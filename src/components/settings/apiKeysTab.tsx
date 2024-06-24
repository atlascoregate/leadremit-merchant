import React, { useEffect, useState } from "react";
import Card from "@/components/Card";
import { copyToClipboard, notifyError } from "@/util/utils";
import Image from "next/image";
import { getAPICredentials, generateAccessKey, generateEncrytionKey } from "@/services/settings";

const ApiKeysTab = () => {
  const [apiCredentials, setApiCredentials] = useState({
    public_key: "",
    secret_key: "",
    encryption_secret: "",
    encryption_iv: "",
  });

  useEffect(() => {
    const fetchAPICredentials = async () => {
      try {
        const response = await getAPICredentials();
        setApiCredentials(response);
      } catch (error) {
        notifyError((error as Error).message);
      }
    };
    fetchAPICredentials();
  }, []);

  const updateApiCredentials = (values: any) => {
    setApiCredentials((prev) => ({ ...prev, ...values }));
  };

  const handleGenerateNewKeys = async () => {
    try {
      const response = await generateAccessKey();
      updateApiCredentials(response);
    } catch (error) {
      notifyError((error as Error).message);
    }
  };

  const handleGenerateNewEncryptionKey = async () => {
    try {
      const response = await generateEncrytionKey();
      updateApiCredentials(response);
    } catch (error) {
      notifyError((error as Error).message);
    }
  };

  const KeyDisplay: React.FC<{ label: string, value: string }> = ({ label, value }) => {
    return (
      <div className="flex items-center rounded-lg p-2">
        <span className="bg-[#D3D3D3] sarepayPrimary font-semibold rounded-l-lg px-3 py-2">{label}</span>
        <span className="bg-[#EEEEEE] text-gray-700 font-mono flex-1 px-3 py-2">{value}</span>
        <span className="bg-[#D3D3D3] p-2 rounded-r-lg cursor-pointer" onClick={() => copyToClipboard(value)}>
          <Image src="/images/dashboard/copy.svg" alt="Copy Icon" width={20} height={20} />
        </span>
      </div>
    );
  };

  return (
    <div>
      <Card>
        <h2 className="font-bold text-2xl mt-2">API Keys</h2>
        <div className="mt-12">
          <div>
            <KeyDisplay label="PUBLIC KEY" value={apiCredentials.public_key} />
            <KeyDisplay label="SECRET KEY" value={apiCredentials.secret_key} />
            <div onClick={handleGenerateNewKeys} className="flex justify-end w-full mt-2">
              <p className="w-15 p-2 rounded bg-[#DAEAFF] sarepayPrimary">Generate New Keys</p>
            </div>
          </div>

          <div className="mt-10">
            <KeyDisplay label="ENCRYPTION KEY" value={apiCredentials.encryption_secret} />
            <KeyDisplay label="IV" value={apiCredentials.encryption_iv} />
            <div onClick={handleGenerateNewEncryptionKey} className="flex justify-end w-full mt-2">
              <p className="w-15 p-2 rounded bg-[#DAEAFF] sarepayPrimary">Generate New Encryption Keys </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ApiKeysTab;
