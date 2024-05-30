import React from "react";
import Layout from "@/components/layout/dashboard-layout";
import Image from "next/image";
import Button from "@/components/button";
import TabComponent from "@/components/tab-component";
import DashboardLayout from "@/components/layout/dashboard-layout";

const Documentation = () => {
    return (
        <DashboardLayout pageTitle="Sub Accounts" icon="/images/dashboard/your-business/sub-accounts.svg">
            <div>
                <div className="m-5 lg:m-10 bg-white p-10 rounded mt-28 lg:mt-10">
                    <div>
                        <h6 className="openSansBold text-lg">Integrating Website Payment</h6>
                        <p className="mt-5 openSansLight text-sm">
                            Receiving money on your website is now easy with simple integration at a fee of 2% per transaction. This document will introduce you to all the basic information you need to better understand our technologies. To start receiving payment on your website, all you need to do is copy the HTML form code below to your website page.
                        </p>
                    </div>
                    <div className="border border-gray-300 shadow-lg p-3 mt-10">
                        <pre className="text-[#007AB5] ralewayRegular">
{`
<form method="POST" action="https://app.sarepay.com/api/payment/merchant/create">
  <input type="hidden" name="token" value="MERCHANT_KEY" />
  <input type="hidden" name="public_key" value="PUBLIC_KEY" />
  <input type="hidden" name="callback_url" value="https://example.com/success" />
  <input type="hidden" name="reference_code" value="REF_000001" />
  <input type="hidden" name="amount" value="10000" />
  <input type="hidden" name="email" value="user@test.com" />
  <input type="hidden" name="first_name" value="John" />
  <input type="hidden" name="last_name" value="Doe" />
  <input type="hidden" name="title" value="Payment For Products" />
  <input type="hidden" name="description" value="The description of entire payments" />
  <input type="hidden" name="quantity" value="10" />
  <input type="hidden" name="currency" value="NGN" />
  <input type="submit" value="submit" />
</form>
`}
                        </pre>
                    </div>
                    <Button className="mt-5" text="Copy Code" ariaLabel="Copy Code" small primary />
                </div>

                <div className="m-5 lg:m-10 bg-white p-10 rounded mt-28 lg:mt-12">
                    <div>
                        <h6 className="openSansBold text-lg">Using Postman</h6>
                        <h6 className="openSansBold text-lg">Create Payment Request</h6>
                    </div>

                    <TabComponent />

                    <div className="mt-10 poppinsRegular">
                        <h1 className="text-xl">Successful Json Callback</h1>
                        <pre className="text-[#007AB5] ralewayRegular">
{`
{
    "message": "Order Created Successfully",
    "status": "success",
    "redirect": "https://example.com/merchant/1/0fc073ef-73e9-42f1-9ebe-ca3383d1b37a",
    "data": {
        "user_id": 3,
        "website_id": 1,
        "currency_id": 4,
        "reference_code": "REF_000002",
        "amount": "1000",
        "quantity": "5",
        "meta": {
            "title": "Payment for product purchasing",
            "first_name": "John",
            "last_name": "Deo",
            "description": "The description of entire payments",
            "callback_url": "https://example.com/success",
            "ip_address": "127.0.0.1",
            "user-agent": "PostmanRuntime/7.29.2"
        },
        "uuid": "0fc073ef-73e9-42f1-9ebe-ca3383d1b37a",
        "updated_at": "2022-08-22T05:47:04.000000Z",
        "created_at": "2022-08-22T05:47:04.000000Z",
        "id": 1
    }
}
`}
                        </pre>
                    </div>
                    <Button className="mt-5" text="Copy Code" ariaLabel="Copy Code" small primary />
                </div>

                <div className="m-5 lg:m-10 bg-white p-10 rounded mt-28 lg:mt-12">
                    <div>
                        <h6 className="openSansBold text-lg">Verify Payment</h6>
                        <p className="openSansRegular mt-5">
                            Depending on your callback URL is not fully secure, ensure you verify payment with our API before going further.
                        </p>
                    </div>
                    <div>
                        <pre className="text-[#007AB5] ralewayRegular">
{`
$ch = curl_init();
curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_URL, "https://app.sarepay.com/api/payment/verify");
`}
                        </pre>
                        <Button className="mt-5" text="Copy Code" ariaLabel="Copy Code" small primary />
                    </div>

                    <div className="mt-10 poppinsRegular">
                        <h1 className="text-xl">Successful Json Callback</h1>
                        <pre className="text-[#007AB5] ralewayRegular">
{`
{
    "message": "Order Created Successfully",
    "status": "success",
    "redirect": "https://example.com/merchant/1/0fc073ef-73e9-42f1-9ebe-ca3383d1b37a",
    "data": {
        "user_id": 3,
        "website_id": 1,
        "currency_id": 4,
        "reference_code": "REF_000002",
        "amount": "1000",
        "quantity": "5",
        "meta": {
            "title": "Payment for product purchasing",
            "first_name": "John",
            "last_name": "Deo",
            "description": "The description of entire payments",
            "callback_url": "https://example.com/success",
            "ip_address": "127.0.0.1",
            "user-agent": "PostmanRuntime/7.29.2"
        },
        "uuid": "0fc073ef-73e9-42f1-9ebe-ca3383d1b37a",
        "updated_at": "2022-08-22T05:47:04.000000Z",
        "created_at": "2022-08-22T05:47:04.000000Z",
        "id": 1
    }
}
`}
                        </pre>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default Documentation;
