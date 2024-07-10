import Sidebar from "@/components/onboarding/sidebar";
import Button from "@/components/button";
import Image from "next/image";
import useAuthentication from "@/stores/useAuthentication";
import { useRouter } from "next/router";
import Link from "next/link";
import * as Yup from "yup";
import { capitalizeFirstLetter, notifyError } from "@/util/utils";
import { useFormik } from "formik";
import { useState } from "react";
import FloatingLabelInput from "@/components/floating-input";
import Loader from "@/components/loader";
import Modal from "@/components/modal";
import UploadCACFile from "@/components/upload-sample";
import { useParams } from "next/navigation";
import WebPageTitle from "@/components/WebPageTitle";

type RegisterType = {
  firstname: string;
  lastname: string;
  email: string;
  phone: string;
  bvn: string;
  cac_document: string;
  nin: string;
  registration_number: string;
  password: string;
  password_confirmation: string;
  business_name: string;
  business_type: string;
  agree_to_terms: boolean;
};

const RegisterPage: React.FC = () => {
  const router = useRouter();
  const params = useParams();
  const { signUp } = useAuthentication();
  const [isLoading, setIsLoading] = useState(false);
  const [cacModal, setCACModal] = useState(false);
  const [ninModal, setNINModal] = useState(false);
  const [successModal, setSuccessModal] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [register, setRegister] = useState<RegisterType>({
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
    bvn: "",
    cac_document: "",
    nin: "",
    registration_number: "",
    password: "",
    password_confirmation: "",
    business_name: "",
    business_type: params?.business as string,
    agree_to_terms: false,
  });

  const navigateBack = () => {
    router.back();
  };

  const onFileUpload = (file: File, name: string) => {
    setRegister({ ...register, [name]: file });
    const fileUrl = URL.createObjectURL(file);
    setPreviewUrl(fileUrl);
  };

  const capitalizedBusiness =
    typeof params?.business === "string"
      ? capitalizeFirstLetter(params?.business)
      : Array.isArray(params?.business) && params?.business.length > 0
      ? capitalizeFirstLetter(params?.business[0])
      : "";

  const passwordValidation = Yup.string()
    .required("Password is required!")
    .matches(
      /[!@#$%^&*(),.?":{}|<>]/,
      "Password must contain at least one symbol."
    )
    .matches(/\d/, "Password must contain at least one number.")
    .min(12, "Password must be at least 12 characters long")
    .matches(/[a-z]/, "Password must contain at least one lowercase letter")
    .matches(/[A-Z]/, "Password must contain at least one uppercase letter");

  const formik = useFormik({
    initialValues: {
      firstname: "",
      lastname: "",
      email: "",
      phone: "",
      bvn: "",
      cac_document: "",
      nin: "",
      registration_number: "",
      password: "",
      password_confirmation: "",
      business_name: "",
      agree_to_terms: false,
      business_type: params?.business,
    },
    validationSchema: Yup.object().shape({
      firstname: Yup.string().required("First Name is required!"),
      lastname: Yup.string().required("Last Name is required!"),
      phone: Yup.string()
        .required("Phone number is required!")
        .matches(/^\d{11}$/, "Phone number must be exactly 11 digits"),
      bvn: Yup.string()
        .required("BVN is required!")
        .matches(/^\d{11}$/, "BVN must be exactly 11 digits"),
      nin: Yup.string().matches(/^\d{11}$/, "NIN must be exactly 11 digits"),
      cac_document: Yup.string(),
      registration_number: Yup.string(),
      email: Yup.string()
        .email("Enter a valid email")
        .required("Email address is required!")
        .matches(/\.com$/, "Email must end with .com"),
      password: passwordValidation,
      password_confirmation: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Confirm Password is required"),
      business_name: Yup.string().required("Business Name is required!"),
      agree_to_terms: Yup.boolean()
        .oneOf([true], "You must agree to the terms before proceeding")
        .required("You must agree to the terms"),
    }),
    validateOnMount: true,
    onSubmit: async (values) => {
      handleSubmit(values);
    },
  });

  const handleRegisteredOrNgoSubmit = async (values: any) => {
    setRegister(values);
    setNINModal(true);
  };

  const handleStarterSubmit = async (values: any) => {
    setRegister(values);
    setNINModal(true);
  };

  const handleSubmit = async (values: any) => {
    if (
      capitalizedBusiness === "Registered" ||
      capitalizedBusiness === "Non-profit"
    ) {
      await handleRegisteredOrNgoSubmit(values);
    } else {
      await handleStarterSubmit(values);
    }
  };

  const sampleSubmit = async (values: any) => {
    setIsLoading(true);
    const formData = new FormData();

    const starterKeys: (keyof RegisterType)[] = [
      "firstname",
      "lastname",
      "email",
      "phone",
      "bvn",
      "nin",
      "password",
      "password_confirmation",
      "business_name",
      "business_type",
      "agree_to_terms",
    ];

    const registeredKeys: (keyof RegisterType)[] = [
      "firstname",
      "lastname",
      "email",
      "phone",
      "bvn",
      "nin",
      "registration_number",
      "password",
      "password_confirmation",
      "business_name",
      "cac_document",
      "business_type",
      "agree_to_terms",
    ];

    const keys =
      capitalizedBusiness === "Starter" ? starterKeys : registeredKeys;
    keys.forEach((key) => {
      if (values[key] !== undefined) {
        formData.append(key, values[key] as string | Blob);
      }});
        formData.append("business_type", params?.business as string);
    try {
      const response = await signUp(formData);
      setCACModal(false);
      setNINModal(false);
      formik.resetForm();
      setSuccessModal(true);
    } catch (error) {
      notifyError((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="flex w-full">
        <WebPageTitle
          title={`${capitalizeFirstLetter(
            params?.business as string
          )} | Sarepay Merchant Portal`}
        />
        <Sidebar />
        <div className="w-full lg:w-1/2 md:w-1/2 p-4 lg:p-32 lg:py-10 h-screen overflow-scroll">
          <div className="flex w-full justify-between">
            <div className="flex cursor-pointer" onClick={navigateBack}>
              <Image
                src="/images/black-back-arrow.svg"
                width={15}
                height={5}
                onClick={() => router.back()}
                alt="Back Icon"
              />
              <span className="ml-1 font-light">Back</span>
            </div>
            <Link href="/onboarding/sign-in">
              <h6 className="font-light text-sm">
                Already have an account?
                <span className="font-medium ml-1 sarepayPrimary underline-animation">
                  Sign In
                </span>
              </h6>
            </Link>
          </div>
          <form onSubmit={formik.handleSubmit} className="mt-10">
            <h1 className="text-2xl font-semibold">
              Register {capitalizedBusiness} Account!
            </h1>
            <p className="font-light mt-1 mb-5">
              For the purpose of industry regulation, your details are required.
            </p>
            <div className="grid grid-cols-2 gap-5 mt-10">
              <FloatingLabelInput
                label="First Name"
                id="firstname"
                type="text"
                htmlFor="firstname"
                formik={formik}
                {...formik.getFieldProps("firstname")}
              />
              <FloatingLabelInput
                label="Last Name"
                id="lastname"
                type="text"
                htmlFor="lastname"
                formik={formik}
                {...formik.getFieldProps("lastname")}
              />
            </div>
            <div className="grid grid-cols-2 gap-5">
              <FloatingLabelInput
                label="Business Name"
                id="business_name"
                type="text"
                htmlFor="business_name"
                formik={formik}
                {...formik.getFieldProps("business_name")}
              />
              <FloatingLabelInput
                label="Phone"
                id="phone"
                type="text"
                htmlFor="phone"
                formik={formik}
                {...formik.getFieldProps("phone")}
                maxLength={11}
                numberOnly
              />
            </div>
            <FloatingLabelInput
              label="BVN"
              id="bvn"
              type="text"
              htmlFor="bvn"
              formik={formik}
              maxLength={11}
              {...formik.getFieldProps("bvn")}
              numberOnly
            />
            <FloatingLabelInput
              label="Email Address"
              id="email"
              type="text"
              htmlFor="email"
              formik={formik}
              {...formik.getFieldProps("email")}
            />
            <FloatingLabelInput
              label="Password"
              id="password"
              type="password"
              htmlFor="password"
              formik={formik}
              {...formik.getFieldProps("password")}
            />
            <FloatingLabelInput
              label="Password Confirmation"
              id="password_confirmation"
              type="password"
              htmlFor="password_confirmation"
              formik={formik}
              {...formik.getFieldProps("password_confirmation")}
            />
            <div className="flex items-center">
              <input
                id="agree_to_terms"
                type="checkbox"
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                checked={formik.values.agree_to_terms}
                onChange={formik.handleChange}
              />
              <label
                htmlFor="agree_to_terms"
                className="ml-2 block text-sm text-gray-900"
              >
                I consent to the collection and processing of my personal data
                in line with data regulations as described in the
                <Link href="#" className="ml-1 font-medium text-primary">
                  Sarepay Privacy Policy
                </Link>
              </label>
            </div>
            {formik.touched.agree_to_terms && formik.errors.agree_to_terms ? (
              <div className="text-danger inline-block text-xs font-medium pt-1">
                {formik.errors.agree_to_terms}
              </div>
            ) : null}
            <div className="flex justify-center mt-5">
              <Button
                className="w-full"
                text="Sign Up"
                ariaLabel="Sign Up Button"
                disabled={isLoading}
                primary
              />
            </div>
          </form>
          <div className="flex justify-center mt-5">
            <Image
              src={"/images/lock.svg"}
              alt={"locked"}
              width={10}
              height={24}
              priority
            />
            <span className="ml-3 infoGrey text-xs">
              Your Info is safely secured
            </span>
          </div>
        </div>
      </div>
      <Modal isOpen={ninModal} onClose={() => setNINModal(false)} width={true}>
        <div className="flex">
          <div className="mr-2">
            <Image
              src="/images/nimc.svg"
              alt="nimc-image"
              width={300}
              height={300}
              priority
            />
          </div>
          <div>
            <h3 className="font-bold">Enter NIN</h3>
            <p className="mb-5">Enter the NIN of the Business Owner</p>
            <div className="mt-10">
              <FloatingLabelInput
                label="NIN"
                id="nin"
                type="text"
                htmlFor="nin"
                formik={formik}
                {...formik.getFieldProps("nin")}
                numberOnly
              />
              <Button
                ariaLabel="Submit"
                text={isLoading ? <Loader /> : "Submit"}
                onClick={async () => {
                  if (
                    capitalizedBusiness === "Registered" ||
                    capitalizedBusiness === "Non-profit"
                  ) {
                    setRegister({
                      ...register,
                      nin: formik.values.nin,
                    });
                    setNINModal(false);
                    setCACModal(true);
                  } else {
                    await sampleSubmit({
                      ...register,
                      nin: formik.values.nin,
                    });
                    setNINModal(false);
                  }
                }}
                disabled={!formik.values.nin || isLoading}
                primary
              />
            </div>
          </div>
        </div>
      </Modal>
      <Modal isOpen={cacModal} onClose={() => setCACModal(false)} width={true}>
        <div className="flex">
          <div className="mr-5">
            <Image
              src={previewUrl ? previewUrl : "/images/cac.svg"}
              alt="cac-image"
              width={400}
              height={600}
              priority
            />
          </div>
          <div>
            <h3 className="font-bold mb-5">
              Enter Business Registration Number
            </h3>
            <div>
              <FloatingLabelInput
                label="Registration Number"
                id="registration_number"
                type="text"
                htmlFor="registration_number"
                formik={formik}
                {...formik.getFieldProps("registration_number")}
              />
              <UploadCACFile
                onFileUpload={onFileUpload}
                buttonText="Select File"
                supportedFormats={["JPEG", "PNG", "GIF"]}
                name="cac_document"
                previewUrl={previewUrl}
              />
              <Button
                ariaLabel="Submit"
                text={isLoading ? <Loader /> : "Submit"}
                onClick={async () => {
                  await sampleSubmit({
                    ...register,
                    registration_number: formik.values.registration_number,
                  });
                }}
                primary
                disabled={!formik.values.registration_number}
              />
            </div>
          </div>
        </div>
      </Modal>
      <Modal isOpen={successModal}>
        <div className="w-full flex justify-center">
          <Image
            src="/images/circle-check-full.svg"
            alt="check-image"
            width={100}
            height={100}
            priority
          />
        </div>
        <h6 className="text-center font-bold mt-5 text-2xl">Success</h6>
        <p className=" mt-5 text-center">
          A Verification Email as been sent your email <br />
          <span className="sarepayPrimary">{register?.email}</span>
        </p>
        <div className="mt-5">
          <Button
            ariaLabel="Log In"
            text="Log In"
            primary
            onClick={() => {
              router.push("/onboarding/sign-in");
            }}
          />
        </div>
      </Modal>
    </>
  );
};

export default RegisterPage;
