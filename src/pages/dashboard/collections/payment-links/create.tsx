import Layout from "@/components/layout/dashboard-layout";
import Image from "next/image";
import { useRouter } from "next/router";
import AddPaymentLink from "@/components/collections/AddPaymentLink";
const CreatePaymentLink = () => {
  const router = useRouter();

  return (
    <Layout
      pageTitle="Create Payment Link"
      icon="/images/dashboard/collections/payment-links.svg"
    >
      <Image
        src="/images/arrow-back.svg"
        className="cursor-pointer"
        width={36}
        height={36}
        onClick={() => router.back()}
        alt="back icon"
      />

      <AddPaymentLink createLink />
    </Layout>
  );
};

export default CreatePaymentLink;
