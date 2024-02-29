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
    <div className="upload-container flex w-full justify-between mb-5">
      <div className="upload-image">
        <Image
          src="/images/dashboard/upload.svg"
          alt="Back Arrow"
          width={50}
          height={50}
          priority
        />
      </div>
      <div className="upload-text">
        <p>Upload Proof of Address*</p>
        <p>JPG, PNG or PDF, file size no more than 10MB</p>
      </div>
      <div className="upload-button">
        <input type="file" id="fileInput" onChange={handleFileChange} />
      </div>
    </div>
  );
};

export default UploadComponent;
