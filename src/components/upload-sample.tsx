import React, { ChangeEvent, useRef, useState } from "react";
import Image from "next/image";

interface UploadCACFileProps {
  onFileUpload: (file: File, name: string) => void;
  buttonText?: string;
  supportedFormats?: string[];
  name: string;
  previewUrl: string | null;
}

const UploadCACFile: React.FC<UploadCACFileProps> = ({
  onFileUpload,
  buttonText = "Browse",
  supportedFormats = ["image/jpeg", "image/jpg", "image/png", "application/pdf"],
  name,
  previewUrl,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files && event.target.files[0];
    if (file) {
      const fileUrl = URL.createObjectURL(file);
      onFileUpload(file, name);
      setUploadedFile(file);
    }
  };

  const handleDelete = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setUploadedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="upload-container mb-5">
      <div className="flex w-full justify-center"></div>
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
            <h6 className="uploadText text-sm">
              Drag & drop a CAC files or <span className="sarepayBlue">Browse</span>
            </h6>
            <p className="text-xs uploadP mt-1">
              Supported formates: JPEG, PNG,PDF            </p>
          </div>
        </div>
        <div>
          <button
            onClick={handleButtonClick}
            className="uploadButton text-xs"
            type="button"
          >
            {buttonText.toUpperCase()}
          </button>
          <input
            type="file"
            ref={fileInputRef}
            name={name}
            onChange={handleFileChange}
            accept={supportedFormats.join(", ")}
            className="hidden"
          />
        </div>
      </div>
    </div>
  );
};

export default UploadCACFile;
