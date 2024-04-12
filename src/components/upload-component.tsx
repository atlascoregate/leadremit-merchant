import React, { ChangeEvent } from "react";
import Image from "next/image";

interface UploadComponentProps {
  onFileChange: (file: File) => void;
}

const UploadComponent: React.FC<UploadComponentProps> = ({ onFileChange }) => {
  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files && event.target.files[0];
    if (file) {
      onFileChange(file);
    }
  };

  return (
    <div className="upload-container mb-5">
      <div className="flex w-full justify-center">
        <Image
          src="/images/dashboard/upload.svg"
          alt="Back Arrow"
          width={50}
          height={50}
          priority
        />
      </div>
      <div className="flex w-full justify-center mt-5">
       <div>
       <h6 className="openSansBold text-center">Drag & drop a CAC files or <span>Browse</span></h6>
        <p className="openSansThin text-center text-xs text-[#676767]">Supported formats: JPEG, PNG,PDF</p>
       </div>
      </div>
    
    </div>
  );
};

export default UploadComponent;
