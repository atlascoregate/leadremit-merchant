import React, { ChangeEvent, useRef } from "react";
import Image from "next/image";


interface UploadComponentProps {
  onFileChange: (file: File, name: string) => void;
  buttonText?: string;
  supportedFormats?: string[];
  name: string;
  text: string;
}

const UploadComponent: React.FC<UploadComponentProps> = ({
  onFileChange,
  buttonText = "Browse",
  supportedFormats = ["IMAGE/JPEG", "IMAGE/PNG", "APPLICATION/PDF",],
  name,
  text,
}) => {
  const fileInputRef = useRef(null);

  const handleButtonClick = () => {
    // fileInputRef?.current?.click();
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    event.preventDefault();
    const file = event.target.files && event.target.files[0];
    if (file) {
      onFileChange(file, name);
    }
  };
  return (
    <div className="upload-container mb-5">
      <div className="flex w-full justify-center">
      </div>
      <div className="flex w-full justify-between mt-5 p-2">
        <div className="flex">
          <Image
            src="/images/dashboard/upload.svg"
            alt="Upload SVG"
            width={50}
            height={50}
            priority
          />
          <div className="ml-3">
            <h6 className="uploadText text-sm openSansLight">{text}<span className="text-red-600">*</span></h6>
            <p className="text-xs uploadP mt-1">JPG, PNG or PDF, file size no more than 10MB</p>
          </div>
        </div>
        <div>
          <button onClick={handleButtonClick} className="uploadButton text-xs">SELECT FILE</button>
          <input
            type="file"
            ref={fileInputRef}
            style={{ display: 'none' }}
            name={name}
            onChange={handleFileChange}
            accept={supportedFormats.map(format => `${format.toLowerCase()}`).join(', ')}
          />
        </div>      
        </div>
    </div>
  );
};

export default UploadComponent;
