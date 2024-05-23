import React, { ChangeEvent, useRef } from "react";
import Image from "next/image";
import {uploadKycFile} from "@/services/kyc"
import { notifyError } from "@/util/utils";


interface UploadComponentProps {
  onFileUpload: (file: string,name: string) => void;
  buttonText?: string;
  supportedFormats?: string[];
  name: string;
  text: string;
}

const UploadComponent: React.FC<UploadComponentProps> = ({
  onFileUpload,
  buttonText = "Browse",
  supportedFormats = ["IMAGE/JPEG", "IMAGE/JPG","IMAGE/PNG", "APPLICATION/PDF",],
  name,
  text,
}) => {
  const fileInputRef = useRef(null);

  const handleButtonClick = () => {
    // fileInputRef?.current?.click();
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files && event.target.files[0];
    if (file) {
      const formData = new FormData();
        formData.append("file", file)
        formData.append("folder", "kyc_documents")
      try {
        const response = await uploadKycFile(formData)
        onFileUpload(response.data.file,name)
      } catch (error) {
        notifyError((error as Error).message);
      }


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
          <button onClick={handleButtonClick} className="uploadButton text-xs" type="button">SELECT FILE</button>
          <input
            type="file"
            ref={fileInputRef}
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
