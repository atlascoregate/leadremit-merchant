import React, { useEffect, useState } from "react";
import Layout from "@/components/layout";
import Button from "@/components/button";
import Link from "next/link";
import useKyc from "@/stores/useKyc";
import useAuthentication from "@/stores/useAuthentication";
import { useRouter } from "next/router";
import EmptyState from "@/components/EmptyState";
import Image from "next/image";
import moment from "moment";
import WebPageTitle from "@/components/WebPageTitle";

interface BusinessProps {
  title: string;
}

interface Field {
  key: string;
  value: string;
}

interface UserKyc {
  created_at: string;
  status: string;
  fields: Field[];
}

const Business: React.FC<BusinessProps> = ({ title }) => {
  useAuthentication();
  const { getKyc, userKyc, getKycLoading } = useKyc();
  const [show, setShow] = useState(false);
  const router = useRouter();
  const columns = ["", "Business Type", "Status", "Compliance Comment", "Submitted Date"];

  const Card: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return <div className="bg-white rounded-md shadow-md">{children}</div>;
  };

  const getField = (key: any) => userKyc?.fields?.find((field: Field) => field.key.trim() === key)?.value || "N/A";
  const directorsDocument = getField('Directors Document');
  const cacDocument = getField('CAC Document');
  const statusOfCompany = getField('Status of Company');
  const beneficiaryDocument = getField('Beneficiary Document');
  const proofOfBusinessAddress = getField('Proof of Business Address');
  const idFile = getField('ID File');
  const proofOfAddress = getField('Proof of Address');


  const toggleShow = () => {
    setShow(!show);
  };

  const formatDate = (date: any) => {
    return moment(date).format("YYYY-MM-DD");
  };

  useEffect(() => {
    getKyc();
  }, [getKyc]);

  return (
    <Layout pageTitle="KYC Verification" icon="kyc">
      <WebPageTitle title="KYC | Sarepay Merchant Portal" />
      <div>
        {getKycLoading.isLoading ? (
          <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-white opacity-75 z-50"></div>
        ) : userKyc && userKyc.fields.length !== 0 ? (
          <Card>
            <div className="flex justify-between p-5">
              <h6 className={`text-center font-bold py-3 px-3 ${userKyc.status === "Approved"
                ? "sarepayPrimary"
                : "text-danger"
                }`}>KYC Status: {userKyc.status}</h6>
              <Link href="/your-business/kyc-verification/kyc-form">
                <Button text="Submit New Document" ariaLabel="Submit New Document" disabled={userKyc.status !== 'Rejected'} primary medium />
              </Link>
            </div>
            <div className="grid grid-cols-5 bg-[#F5F8FA] p-2">
              {columns.map((item, index) => (
                <p key={index.toString() + item} className="text-[#6E6893] font-bold uppercase">
                  {item}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-5 p-2 items-center">
              <Image
                src="/images/dashboard/your-business/kyc-dropdown.svg"
                onClick={toggleShow}
                width={20}
                height={20}
                alt="KYC Dropdown"
              />
              <p>{userKyc.fields[0].value}</p>
              <p className={`font-bold ${userKyc.status === "Approved"
                ? "sarepayPrimary"
                : "text-danger"
                }`}>{userKyc.status}</p>
              <p>{userKyc.comment || "N/A"}</p>
              <p>{formatDate(userKyc.created_at)}</p>
            </div>
            {show && (
              <div>
                {userKyc.fields[0].value === "Starter Business" ?
                  <div>
                    <div>
                      <div className="grid grid-cols-5 gap-4 p-4 bg-[#D9D5EC]">
                        <h3 className="text-[#6E6893] font-semibold text-sm">ID Number</h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">Document Type</h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">Document</h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">BVN</h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">NIN</h3>
                      </div>
                      <div className="grid grid-cols-5 gap-4 p-4">
                        <p>{getField('ID Number')}</p>
                        <p>{getField('ID Type')}</p>

                        <p>
                          {idFile !== "N/A" ? (
                            <Link href={idFile} passHref legacyBehavior>
                             <a target="_blank" rel="noopener noreferrer" className="sarepayPrimary underline font-bold">
                                View Document
                              </a>
                            </Link>
                          ) : (
                            "N/A"
                          )}
                        </p>
                        <p>{getField('BVN')}</p>
                        <p>{getField('NIN')}</p>
                      </div>
                    </div>
                    <div>
                      <div className="grid grid-cols-5 gap-4 p-4 bg-[#D9D5EC]">
                        <h3 className="text-[#6E6893] font-semibold text-sm">Date Of Birth</h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">Proof of Address</h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">Note</h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">NIN / Phone Number Match</h3>
                      </div>
                      <div className="grid grid-cols-5 gap-4 p-4">
                        <p>{getField('Date Of Birth')}</p>
                        <p>
                          {proofOfAddress !== "N/A" ? (
                            <Link href={proofOfAddress}  passHref legacyBehavior>
                              <a target="_blank" rel="noopener noreferrer" className="sarepayPrimary underline font-bold">
                                View Document
                              </a>
                            </Link>
                          ) : (
                            "N/A"
                          )}
                        </p>
                        <p>{getField('Note')}</p>
                        <p> {getField('NIN / Phone Number Match')}</p>
                      </div>
                    </div>

                  </div>
                  : <div>
                    <div>
                      <div className="grid grid-cols-5 gap-4 p-4 bg-[#D9D5EC]">
                        <h3 className="text-[#6E6893] font-semibold text-sm">Directors BVN</h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">Directors NIN</h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">Directors ID</h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">Directors Document</h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">Beneficiary ID</h3>
                      </div>
                      <div className="grid grid-cols-5 gap-4 p-4">
                        <p>{getField('Directors BVN')}</p>
                        <p>{getField('Directors NIN')}</p>
                        <p>{getField('Directors ID')}</p>
                        <p>
                          {directorsDocument !== "N/A" ? (
                            <Link href={directorsDocument} passHref legacyBehavior>
                             <a target="_blank" rel="noopener noreferrer" className="sarepayPrimary underline font-bold">
                                View Document
                              </a>
                            </Link>
                          ) : (
                            "N/A"
                          )}
                        </p>
                        <p>{getField('Beneficiary ID')}</p>
                      </div>
                    </div>

                    <div>
                      <div className="grid grid-cols-5 gap-4 p-4 bg-[#D9D5EC]">
                        <h3 className="text-[#6E6893] font-semibold text-sm">Beneficiary Document</h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">Tax Identification Number</h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">Proof Of Business Address</h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">CAC Document</h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">Status Of Company</h3>
                      </div>

                      <div className="grid grid-cols-5 gap-4 p-4">
                        <p>
                          {beneficiaryDocument !== "N/A" ? (
                            <Link href={beneficiaryDocument} passHref legacyBehavior>
                             <a target="_blank" rel="noopener noreferrer" className="sarepayPrimary underline font-bold">
                                View Document
                              </a>
                            </Link>
                          ) : (
                            "N/A"
                          )}
                        </p>
                        <p>{getField('Tax Identification Number')}</p>
                        <p>
                          {proofOfBusinessAddress !== "N/A" ? (
                            <Link href={proofOfBusinessAddress} passHref legacyBehavior>
                              <a target="_blank" rel="noopener noreferrer" className="sarepayPrimary underline font-bold">
                                View Document
                              </a>
                            </Link>
                          ) : (
                            "N/A"
                          )}
                        </p>
                        <p>
                          {cacDocument !== "N/A" ? (
                            <Link href={cacDocument} passHref legacyBehavior>
                             <a target="_blank" rel="noopener noreferrer" className="sarepayPrimary underline font-bold">
                                View Document
                              </a>
                            </Link>
                          ) : (
                            "N/A"
                          )}
                        </p>
                        <p>
                          {statusOfCompany !== "N/A" ? (
                            <Link href={statusOfCompany} passHref legacyBehavior>
                             <a target="_blank" rel="noopener noreferrer" className="sarepayPrimary underline font-bold">
                                View Document
                              </a>
                            </Link>
                          ) : (
                            "N/A"
                          )}
                        </p>
                      </div>
                    </div>
                    <div>
                      <div className="grid grid-cols-5 gap-4 p-4 bg-[#D9D5EC]">
                        <h3 className="text-[#6E6893] font-semibold text-sm">Business Description</h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">Note</h3>
                      </div>
                      <div className="grid grid-cols-5 gap-4 p-4">
                        <p>
                          {userKyc.fields.find((field: Field) => field.key.trim() === 'Business Description')?.value || "N/A"}
                        </p>
                        <p>
                          {userKyc.fields.find((field: Field) => field.key.trim() === 'Note')?.value || "N/A"}
                        </p>
                      </div>
                    </div>
                  </div>
                }
              </div>
            )}
          </Card>
        ) : (
          <EmptyState
            title="No KYC found"
            subTitle="We couldn't find any KYC"
            image="/images/dashboard/your-business/kyc-emptystate.svg"
          >
            <Button
              text="Submit KYC"
              ariaLabel="Add KYC button"
              className="!w-[191px] !h-[48px]"
              onClick={() => router.push(`/your-business/kyc-verification/kyc-form`)}
              primary
            />
          </EmptyState>
        )}
      </div>
    </Layout>
  );
};

export default Business;
