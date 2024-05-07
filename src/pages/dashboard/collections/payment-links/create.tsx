import Card from "@/components/Card";
import FloatingLabelInput from "@/components/floating-input";
import Button from "@/components/button";
import UploadComponent from "@/components/upload-component";
import Layout from "@/components/layout/dashboard-layout";
import Image from "next/image";
import { useRouter } from "next/router";
import { useFormik } from "formik";
import * as Yup from "yup";
import { addPaymentLink } from "@/services/collections";
import Notify from "@/util/notify";
import AddPaymentLink from "@/components/collections/AddPaymentLink";
const CreatePaymentLink = () => {
  // const router = useRouter();

  // const formik = useFormik({
  //   initialValues: {
  //     title: "",
  //     amount: "",
  //     description: "",
  //     redirectUrl: "",
  //   },
  //   validationSchema: Yup.object().shape({
  //     title: Yup.string().required("Payment link name is required!"),
  //     amount: Yup.string().notRequired(),
  //     description: Yup.string().required("Description is required!"),
  //     redirectUrl: Yup.string().notRequired(),
  //   }),

  //   validateOnMount: true,

  //   onSubmit: async () => {
  //     createPaymentLink();
  //   },
  // });

  // const createPaymentLink = async () => {
  //   const payload = {
  //     title: formik.values.title,
  //     amount: formik.values.amount,
  //     description: formik.values.description,
  //     redirect_url: formik.values.redirectUrl,
  //   };
  //   try {
  //     const response = await addPaymentLink(payload);
  //     // @ts-ignore
  //     Notify.success(response.message);

  //     setTimeout(() => {
  //       router.back();
  //     }, 900);
  //   } catch (error) {
  //     console.log(error);
  //     Notify.error("Error creating payment link");
  //   }
  // };

  return (
    <AddPaymentLink />
    // <Layout
    //   pageTitle="Create Payment Link"
    //   icon="/images/dashboard/collections/payment-links.svg"
    // >
    //   <Image
    //     src="/images/arrow-back.svg"
    //     className="cursor-pointer"
    //     width={36}
    //     height={36}
    //     onClick={() => router.back()}
    //     alt="back icon"
    //   />
    //   <div className="flex justify-center">
    //     <Card className="mt-5 !p-20 w-[648px]">
    //         <form onSubmit={formik.handleSubmit}>
    //         <FloatingLabelInput
    //         label="Payment link name"
    //         id="paymentLinkName"
    //         type="text"
    //         htmlFor="paymentLinkName"
    //         tooltip="Payment Link Allows you to create payment links for a customer, Transaction Charge is 4% per transaction"
    //         formik={formik}
    //         {...formik.getFieldProps("title")}
    //       />

    //       <FloatingLabelInput
    //         label="Amount"
    //         id="amount"
    //         type="text"
    //         htmlFor="amount"
    //         tooltip="Leave empty to allow customers enter desired amount"
    //         formik={formik}
    //         {...formik.getFieldProps("amount")}
    //       />

    //       <FloatingLabelInput
    //         label="Description"
    //         id="description"
    //         type="text"
    //         htmlFor="description"
    //         formik={formik}
    //         {...formik.getFieldProps("description")}
    //       />

    //       <FloatingLabelInput
    //         label="Redirect URL"
    //         id="redirectUrl"
    //         type="text"
    //         htmlFor="redirectUrl"
    //         tooltip="Where to redirect your users after payment"
    //         formik={formik}
    //         {...formik.getFieldProps("redirectUrl")}
    //       />

    //       <div className="flex justify-center mt-5">
    //         <Button
    //           text="Create payment link"
    //           className="w-[400px]"
    //           ariaLabel="Create payment link"
    //           disabled={!formik.isValid}
    //           primary
    //         />
    //       </div>
    //         </form>
    //     </Card>
    //   </div>
    // </Layout>
  );
};

export default CreatePaymentLink;
