import React from 'react';
import Image from "next/image";

const ComingSoon = () => {
  return (
    <div className='flex justify-center w-full'>
      <div>
       <div className='w-full justify-center'>
       <Image
          src="/images/coming-soon.svg"
          alt="Coming Soon"
          width={600}
          height={600}
          priority
        />
       </div>
        <h1 className='text-center poppinsBold text-3xl'>Coming Soon</h1>
        <p className='mt-5 poppinsLight'>Are you Ready to get something new from us. Then subscribe the news latter to get latest updates?</p>
      </div>
    </div>
  );
};

export default ComingSoon;
