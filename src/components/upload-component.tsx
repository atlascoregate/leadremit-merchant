import React, { ChangeEvent } from "react";

interface UploadComponentProps {
  onFileChange: (file: File) => void;
  buttonText?: string;
  supportedFormats?: string[];
}

const UploadComponent: React.FC<UploadComponentProps> = ({
  onFileChange,
  buttonText = "Browse",
  supportedFormats = ["JPEG", "PNG", "PDF"],
}) => {
  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files && event.target.files[0];
    if (file) {
      onFileChange(file);
    }
  };

  return (
    <div className="upload-container mb-5">
      <div className="flex w-full justify-center">
      </div>
      <div className="flex w-full justify-center mt-5">
        <div>
          <h6 className="openSansBold text-center">Drag & drop a CAC file or <span>{buttonText}</span></h6>
          <p className="openSansThin text-center text-xs text-[#676767]">Supported formats: {supportedFormats.join(', ')}</p>
          <input type="file" onChange={handleFileChange} accept={supportedFormats.map(format => `image/${format.toLowerCase()}`).join(', ')} />
        </div>
      </div>
    </div>
  );
};

export default UploadComponent;
