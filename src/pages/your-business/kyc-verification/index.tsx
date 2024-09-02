import React, { Fragment, useEffect, useState } from "react";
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
import Card from "@/components/Card";
import CardSkeleton from "@/components/card-skeleton";
import env from "@/config/env";
import { capitalizeFirstLetter } from "@/util/utils";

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
  const columns = [
    "",
    "Business Type",
    "Status",
    "Compliance Comment",
    "Submitted Date",
  ];
  const getField = (key: any) =>
    userKyc?.fields?.find((field: Field) => field.key.trim() === key)?.value ||
    "N/A";
  const directorsDocument = getField("Directors Document");
  const cacDocument = getField("CAC Document");
  const statusOfCompany = getField("Status of Company");
  const beneficiaryDocument = getField("Beneficiary Document");
  const proofOfBusinessAddress = getField("Proof of Business Address");
  const idFile = getField("Document Type");
  const proofOfAddress = getField("Proof of Address");
  const { imageUrl } = env;

  const toggleShow = () => {
    setShow(!show);
  };

  const formatDate = (date: any) => {
    return moment(date).format("YYYY-MM-DD");
  };

  const isStarterBusiness = () => {
    const businessType = getField("Business Type").toLowerCase();
    return businessType === "starter business";
  };
  

  useEffect(() => {
    getKyc();
  }, [getKyc]);

  return (
    <Layout pageTitle="KYC Verification" icon="kyc">
      <WebPageTitle title="KYC | Sarepay Merchant Portal" />
      <div className="p-4">
        {getKycLoading ? (
          <Fragment>
            <CardSkeleton />
          </Fragment>
        ) : userKyc && userKyc.fields.length !== 0 ? (
          <Card>
            <div className="flex flex-col sm:flex-row justify-between p-5">
              <h6
                className={`text-center font-bold py-3 px-3 ${
                  userKyc.status === "Approved"
                    ? "sarepayPrimary"
                    : "text-danger"
                }`}
              >
                KYC Status: {userKyc.status}
              </h6>
              <Link href="/your-business/kyc-verification/kyc-form">
                <Button
                  text="Submit New Document"
                  ariaLabel="Submit New Document"
                  disabled={
                    !(userKyc.status === "Approved" && isStarterBusiness()) &&
                    !(userKyc.status === "Rejected")
                  }
                  primary
                  medium
                />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-5 bg-[#F5F8FA] p-2 gap-2">
              {columns.map((item, index) => (
                <p
                  key={index.toString() + item}
                  className="text-[#6E6893] font-bold uppercase text-xs sm:text-sm"
                >
                  {item}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-5 p-2 items-center gap-2">
              <Image
                src="/images/dashboard/your-business/kyc-dropdown.svg"
                onClick={toggleShow}
                width={20}
                height={20}
                alt="KYC Dropdown"
              />
              <p> {capitalizeFirstLetter(userKyc.fields[0].value)}</p>
              <p
                className={`font-bold ${
                  userKyc.status === "Approved"
                    ? "sarepayPrimary"
                    : "text-danger"
                }`}
              >
                {userKyc.status}
              </p>
              <p>{userKyc.comment || "N/A"}</p>
              <p>{formatDate(userKyc.created_at)}</p>
            </div>
            {show && (
              <div>
                {isStarterBusiness() ? (
                  <div>
                    <div>
                      <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 p-4 bg-[#D9D5EC]">
                        <h3 className="text-[#6E6893] font-semibold text-sm">
                          ID Number
                        </h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">
                          Document Type
                        </h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">
                          Document
                        </h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">
                          BVN
                        </h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">
                          NIN
                        </h3>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 p-4">
                        <p>{getField("ID number")}</p>
                        <p>{getField("Document Type")}</p>
                        <p>
                          {idFile !== "N/A" ? (
                            <Link
                              href={`${imageUrl}/${idFile}`}
                              passHref
                              legacyBehavior
                            >
                              <a
                                target="_blank"
                                rel="noopener noreferrer"
                                className="sarepayPrimary underline font-bold text-sm"
                              >
                                View Document
                              </a>
                            </Link>
                          ) : (
                            "N/A"
                          )}
                        </p>
                        <p>{getField("BVN")}</p>
                        <p>{getField("NIN")}</p>
                      </div>
                    </div>
                    <div>
                      <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 p-4 bg-[#D9D5EC]">
                        <h3 className="text-[#6E6893] font-semibold text-sm">
                          Date Of Birth
                        </h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">
                          Proof of Address
                        </h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">
                          Note
                        </h3>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 p-4">
                        <p>{getField("Date of Birth")}</p>
                        <p>
                          {proofOfAddress !== "N/A" ? (
                            <Link
                              href={`${imageUrl}/${proofOfAddress}`}
                              passHref
                              legacyBehavior
                            >
                              <a
                                target="_blank"
                                rel="noopener noreferrer"
                                className="sarepayPrimary underline font-bold text-sm"
                              >
                                View Document
                              </a>
                            </Link>
                          ) : (
                            "N/A"
                          )}
                        </p>
                        <p>{getField("Note")}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div>
                      <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 p-4 bg-[#D9D5EC]">
                        <h3 className="text-[#6E6893] font-semibold text-sm">
                          Directors BVN
                        </h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">
                          Directors NIN
                        </h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">
                          Directors ID
                        </h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">
                          Directors Document
                        </h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">
                          Beneficiary ID
                        </h3>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 p-4">
                        <p>{getField("Directors BVN")}</p>
                        <p>{getField("Directors NIN")}</p>
                        <p>{getField("Directors ID")}</p>
                        <p>
                          {directorsDocument !== "N/A" ? (
                            <Link
                              href={`${imageUrl}/${directorsDocument}`}
                              passHref
                              legacyBehavior
                            >
                              <a
                                target="_blank"
                                rel="noopener noreferrer"
                                className="sarepayPrimary underline font-bold text-sm"
                              >
                                View Document
                              </a>
                            </Link>
                          ) : (
                            "N/A"
                          )}
                        </p>
                        <p>{getField("Beneficiary ID")}</p>
                      </div>
                    </div>

                    <div>
                      <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 p-4 bg-[#D9D5EC]">
                        <h3 className="text-[#6E6893] font-semibold text-sm">
                          Beneficiary Document
                        </h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">
                          Tax Identification Number
                        </h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">
                          Proof Of Business Address
                        </h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">
                          CAC Registration Certificate
                        </h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">
                          MEMART or its equivalent
                        </h3>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 p-4">
                        <p>
                          {beneficiaryDocument !== "N/A" ? (
                            <Link
                              href={`${imageUrl}/${beneficiaryDocument}`}
                              passHref
                              legacyBehavior
                            >
                              <a
                                target="_blank"
                                rel="noopener noreferrer"
                                className="sarepayPrimary underline font-bold text-sm"
                              >
                                View Document
                              </a>
                            </Link>
                          ) : (
                            "N/A"
                          )}
                        </p>
                        <p>{getField("Tax Identification Number")}</p>
                        <p>
                          {proofOfBusinessAddress !== "N/A" ? (
                            <Link
                              href={`${imageUrl}/${proofOfBusinessAddress}`}
                              passHref
                              legacyBehavior
                            >
                              <a
                                target="_blank"
                                rel="noopener noreferrer"
                                className="sarepayPrimary underline font-bold text-sm"
                              >
                                View Document
                              </a>
                            </Link>
                          ) : (
                            "N/A"
                          )}
                        </p>
                        <p>
                          {cacDocument !== "N/A" ? (
                            <Link
                              href={`${imageUrl}/${cacDocument}`}
                              passHref
                              legacyBehavior
                            >
                              <a
                                target="_blank"
                                rel="noopener noreferrer"
                                className="sarepayPrimary underline font-bold text-sm"
                              >
                                View Document
                              </a>
                            </Link>
                          ) : (
                            "N/A"
                          )}
                        </p>
                        <p>
                          {statusOfCompany !== "N/A" ? (
                            <Link
                              href={`${imageUrl}/${statusOfCompany}`}
                              passHref
                              legacyBehavior
                            >
                              <a
                                target="_blank"
                                rel="noopener noreferrer"
                                className="sarepayPrimary underline font-bold text-sm"
                              >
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
                      <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 p-4 bg-[#D9D5EC]">
                        <h3 className="text-[#6E6893] font-semibold text-sm">
                          Business Description
                        </h3>
                        <h3 className="text-[#6E6893] font-semibold text-sm">
                          Note
                        </h3>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 p-4">
                        <p>
                          {userKyc.fields.find(
                            (field: Field) =>
                              field.key.trim() === "Business Description"
                          )?.value || "N/A"}
                        </p>
                        <p>
                          {userKyc.fields.find(
                            (field: Field) => field.key.trim() === "Note"
                          )?.value || "N/A"}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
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
              onClick={() =>
                router.push(`/your-business/kyc-verification/kyc-form`)
              }
              primary
            />
          </EmptyState>
        )}
      </div>
    </Layout>
  );
};

export default Business;
