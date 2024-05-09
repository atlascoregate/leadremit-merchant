import Card from "@/components/Card";
import FloatingLabelInput from "@/components/floating-input";
import Button from "@/components/button";
import { useRouter } from "next/router";
import { useFormik } from "formik";
import * as Yup from "yup";
import { addPaymentLink } from "@/services/collections";
import Notify from "@/util/notify";
import { useEffect } from "react";
import useClickEvent from "@/stores/useClickEvent";

interface AddPaymentLinkProps {
  createLink?: boolean;
  fetchPaymentLinks?: () => void;
  closeModal?: () => void;
}

const AddPaymentLink: React.FC<AddPaymentLinkProps> = ({
  createLink,
  fetchPaymentLinks,
  closeModal,
}) => {
  const router = useRouter();
  const { selectedItem } = useClickEvent();

  const formik = useFormik({
    initialValues: {
      title: "",
      amount: "",
      description: "",
      redirectUrl: "",
    },
    validationSchema: Yup.object().shape({
      title: Yup.string().required("Payment link name is required!"),
      amount: Yup.string().notRequired(),
      description: Yup.string().required("Description is required!"),
      redirectUrl: Yup.string().notRequired(),
    }),

    validateOnMount: true,

    onSubmit: async () => {
      createAndUpdatePaymentLink();
    },
  });

  useEffect(() => {
    if (!createLink) {
      formik.setValues({
        title: selectedItem.title,
        amount: selectedItem.amount,
        description: selectedItem.meta.description,
        redirectUrl: selectedItem.meta.redirect_url,
      });
    }
  }, []);

  const createAndUpdatePaymentLink = async () => {
    let updateStatus;
    let id;

    const payload = {
      title: formik.values.title,
      amount: formik.values.amount,
      description: formik.values.description,
      redirect_url: formik.values.redirectUrl,
    };
    if (createLink) {
      updateStatus = false;
      id = "";
    } else {
      updateStatus = true;
      id = selectedItem.id;
    }
    try {
      const response = await addPaymentLink(payload, updateStatus, id);
      // @ts-ignore
      Notify.success(response.message);
      closeModal && closeModal();

      setTimeout(() => {
        createLink ? router.back() : fetchPaymentLinks && fetchPaymentLinks();
      }, 900);
    } catch (error) {
      closeModal && closeModal();
      Notify.error(
        `Error ${createLink ? "creating" : "updating"} payment link`
      );
    }
  };

  return (
    <div className="flex justify-center">
      <Card className={`mt-5 w-[648px] ${createLink && "!p-20"}`}>
        <form onSubmit={formik.handleSubmit}>
          <FloatingLabelInput
            label="Payment link name"
            id="paymentLinkName"
            type="text"
            htmlFor="paymentLinkName"
            tooltip="Payment Link Allows you to create payment links for a customer, Transaction Charge is 4% per transaction"
            formik={formik}
            {...formik.getFieldProps("title")}
          />

          <FloatingLabelInput
            label="Amount"
            id="amount"
            type="text"
            htmlFor="amount"
            tooltip="Leave empty to allow customers enter desired amount"
            formik={formik}
            {...formik.getFieldProps("amount")}
          />

          <FloatingLabelInput
            label="Description"
            id="description"
            type="text"
            htmlFor="description"
            formik={formik}
            {...formik.getFieldProps("description")}
          />

          <FloatingLabelInput
            label="Redirect URL"
            id="redirectUrl"
            type="text"
            htmlFor="redirectUrl"
            tooltip="Where to redirect your users after payment"
            formik={formik}
            {...formik.getFieldProps("redirectUrl")}
          />

          <div className="flex justify-center mt-5">
            <Button
              text={createLink ? "Create payment link" : "Update Payment Link"}
              className="w-[400px]"
              ariaLabel="Create payment link"
              disabled={!formik.isValid}
              primary
            />
          </div>
        </form>
      </Card>
    </div>
  );
};

export default AddPaymentLink;
