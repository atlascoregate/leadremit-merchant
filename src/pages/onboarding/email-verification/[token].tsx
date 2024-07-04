import React, { Fragment } from "react";
import Image from "next/image";

const EmailVerificationPage = () => {
  return (
    <Fragment>
      <div className="flex justify-center mt-20">
        <Image
          src="/images/coming-soon.svg"
          alt="Coming Soon"
          width={500}
          height={500}
          priority
        />
      </div>
      <div className="text-center">
      EmailVerificationPage
      </div>
    </Fragment>
  );
};

export default EmailVerificationPage;
