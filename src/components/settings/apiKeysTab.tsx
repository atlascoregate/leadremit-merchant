import React, { useEffect, useState } from "react";
import Card from "@/components/Card";
import { copyToClipboard, notifyError, notifySuccess } from "@/util/utils";
import Button from "@/components/button";
import { getAPICredentials } from "@/services/settings";

const ApiKeysTab = () => {
  const [apiCredentials,setApiCredentials] = useState({})

  const getAPICredentialsDetails = async () => {
    try {
      const response = await getAPICredentials();
      console.log(response,"response")
      setApiCredentials(response)
      notifySuccess(response.message)
    } catch (error) {
      console.log(error,"error")
      notifyError((error as Error).message)
    }
  };


  useEffect(() => {
    getAPICredentialsDetails();
  }, []);

  return <div>
    <Card className="">
      <h2>API Keys</h2>
      <div className="flex items-center bg-gray-100 border border-gray-300 rounded-lg p-3">
        <span className="bg-blue-100 text-blue-700 font-semibold rounded px-2 py-1 mr-3">PUBLIC KEY</span>
        <span className="text-gray-700 font-mono flex-1">test</span>
        <Button
          text="Copy"
          ariaLabel="Copy"
          onClick={() => copyToClipboard("test")}
          small
          primary
        />
      </div>
      <div className="flex items-center bg-gray-100 border border-gray-300 rounded-lg p-3">
        <span className="bg-blue-100 text-blue-700 font-semibold rounded px-2 py-1 mr-3">SECRET KEY</span>
        <span className="text-gray-700 font-mono flex-1">test</span>
        <Button
          text="Copy"
          ariaLabel="Copy"
          onClick={() => copyToClipboard("test")}
          small
          primary
        />
      </div>
      <Button
        text="Generate New Keys"
        ariaLabel="Generate New Keys"
        onClick={() => copyToClipboard("test")}
        small
        primary
      />
      <div className="flex items-center bg-gray-100 border border-gray-300 rounded-lg p-3">
        <span className="bg-blue-100 text-blue-700 font-semibold rounded px-2 py-1 mr-3">ENCRYPTION KEY</span>
        <span className="text-gray-700 font-mono flex-1">test</span>
        <Button
          text="Copy"
          ariaLabel="Copy"
          onClick={() => copyToClipboard("test")}
          small
          primary
        />
      </div>
      <div className="flex items-center bg-gray-100 border border-gray-300 rounded-lg p-3">
        <span className="bg-blue-100 text-blue-700 font-semibold rounded px-2 py-1 mr-3">IV</span>
        <span className="text-gray-700 font-mono flex-1">test</span>
        <Button
          text="Copy"
          ariaLabel="Copy"
          onClick={() => copyToClipboard("test")}
          small
          primary
        />
      </div>
      <Button
        text="Generate New Encryption Keys"
        ariaLabel="Generate New Encryption Keys"
        onClick={() => copyToClipboard("test")}
        small
        primary
      />
    </Card>
  </div>;
};

export default ApiKeysTab;
