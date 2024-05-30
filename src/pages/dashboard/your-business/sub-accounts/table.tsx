import React, { useEffect, Fragment, useState, useRef } from "react";
import Layout from "@/components/layout/dashboard-layout";
import Table from "@/components/table";
import Image from "next/image";
import Button from "@/components/button";
import Card from "@/components/Card";
import EmptyState from "@/components/EmptyState";
import useSubAccount from "@/stores/useSubAccount";
import { useRouter } from "next/router";
import { createPopper } from '@popperjs/core';
import { changeModeToLive } from '@/services/sub-account';
import Modal from "@/components/modal";
import { useFormik } from "formik";
import FloatingLabelInput from "@/components/floating-input";
import * as Yup from "yup";
import { notifyError, notifySuccess } from "@/util/utils";


const SubAccountTable = () => {
  const router = useRouter();
  const btnRef = useRef(null);
  const popperRef = useRef(null);
  const [showPopper, setShowPopper] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const openUpdateModal = () => setIsUpdateOpen(true);
  const closeUpdateModal = () => setIsUpdateOpen(false);
  const { getSubAccountHistory, updateSubAccountAmount, setSubAccountHistoryLoading, subaccounts, deactivateSubAccount } = useSubAccount();
  const [filter, setFilter] = useState({
    search: "",
    startDate: "",
    endDate: "",
    export: "",
  })


  useEffect(() => {
    if (showPopper && btnRef.current && popperRef.current) {
      createPopper(btnRef.current, popperRef.current, {
        placement: 'bottom-start',
      });
    }
  }, [showPopper]);

  const togglePopper = () => {
    setShowPopper(!showPopper);
  };

  const updateDisbursement = async () => {
    const payload = {
      contactEmail: formik.values.contactEmail,
      merchant_name: formik.values.merchant_name,
      mode: formik.values.mode,
      percentage: formik.values.message,
    };
    try {
      const response = await updateSubAccountAmount(payload);
      notifySuccess(response.message);
      router.push({
        pathname: "/dashboard/your-business/sub-accounts/table",
      });
    } catch (error) {
      notifyError((error as Error).message);
    }
  };

  const formik = useFormik({
    initialValues: {
      merchant_name: "",
      mode: false,
      contactEmail: "",
      message: "",
    },
    validationSchema: Yup.object().shape({
      merchant_name: Yup.string().required("Merchant name is required!"),
      mode: Yup.boolean().required("Mode is required!"),
      contactEmail: Yup.string().email("Invalid email format").required("Contact email is required!"),
      message: Yup.string().required("Note is required!"),
    }),
    validateOnMount: true,
    onSubmit: async () => {
      updateDisbursement();
    },
  });

  const handleChangeModeToLive = async () => {
    try {
      const response = await changeModeToLive("ffff");
      setShowPopper(false);
    } catch (error) {
      console.error('Failed to change mode:', error);
    }
  };

  const deleteModal = async () => {
    setIsModalOpen(true)
  };
  const updateModal = async () => {
    setIsUpdateOpen(true)
  };
  const handleDeletion = async () => {
    try {
      const response = await deactivateSubAccount("21");
      setShowPopper(false);
    } catch (error) {
      console.error('Failed to change mode:', error);
    }
  };
  const handleChange = (e: any) => {
    setFilter({ ...filter, search: e.target.value });
  };
  const handleDateRange = (startDate: any, endDate: any) => {
    setFilter({ ...filter, startDate, endDate });
  };



  const columns = [
    "s/n",
    "merchant name",
    "merchant key",
    "notify email",
    "mode",
    "message",
    "created at",
    "action"
  ];

  useEffect(() => {
    setSubAccountHistoryLoading(true)
    getSubAccountHistory({ search: filter.search, end_date: filter.endDate, start_date: filter.startDate, export: filter.export })
  }, [filter.search, filter.startDate, filter.endDate, filter.export])

  return (
    <>
      <Layout pageTitle="Disbursement History" icon="/images/dashboard/logout.svg">
        <div className="">
          <h2 className="text-xl font-semibold">Manage Sub Account</h2>
          <p className="text-sm pt-3 pb-5">
            Manage Sub Account within your company
          </p>
          <Card>
            {setSubAccountHistoryLoading.isLoading ? (
              <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-white opacity-75 z-50"></div>
            ) : setSubAccountHistoryLoading.transactions?.length !== 0 ? (
              <Fragment>
                <div className="flex justify-between pb-5">
                  <div className="relative">
                    <input
                      type="text"
                      id="searchInput"
                      name="searchInput"
                      placeholder="Search by status"
                      onChange={handleChange}
                      className="border-0 h-[40px] w-[392px] bg-[#F5F8FA] text-sm px-12 rounded-md"
                    />

                    <Image
                      src="/images/search.svg"
                      width={20}
                      height={20}
                      alt="Search Icon"
                      className="absolute top-[10px] left-3"
                    />
                  </div>

                  <div className="flex gap-3">
                    <Button
                      ariaLabel="Filter button"
                      text="Filter"
                      onClick={() =>
                        setShowFilter(!showFilter)
                      }
                      className="!w-24 !h-10"
                      plain
                    />
                    <Button
                      ariaLabel="Export button"
                      text="Export"
                      className="!w-24 !h-10"
                      // onClick={handleExport}
                      plain
                    />
                  </div>
                </div>
                <div className="flex justify-end relative -mt-4">
                  {/* <Dropdown onOpen={showFilter}>
                  <Filter handleDateRange={handleDateRange}/>
                </Dropdown> */}
                </div>
                <Table columns={columns} className="mt-7">
                  {subaccounts?.map((item: any, index: number) => (
                    <tr key={index}>
                      <td className="text-sm px-5 py-6">{index + 1}</td>
                      <td className="text-sm px-5 py-6">{item.merchant_name}</td>
                      <td className="text-sm px-5 py-6">{item.merchant_key}</td>
                      <td className="text-sm px-5 py-6">{item.email}</td>
                      <td className="text-sm px-5 py-6">{item.mode}</td>
                      <td className="text-sm px-5 py-6">{item.message}</td>
                      <td className="text-sm px-5 py-6">{item.created_at}</td>
                      <td className="text-sm px-5 py-6">
                        <div ref={btnRef} onClick={togglePopper}>
                          <Image
                            src="/images/dashboard/your-business/ellipsis.svg"
                            className="cursor-pointer"
                            alt="Ellipsis"
                            width={3}
                            height={3}
                            priority
                          />
                        </div>
                        {showPopper && (
                          <div ref={popperRef} className="bg-white shadow-lg rounded z-10">
                            <button onClick={handleChangeModeToLive} className="block text-sm text-gray-700">
                              Live
                            </button>
                            <button onClick={handleChangeModeToLive} className="block text-sm text-gray-700">
                              Transaction
                            </button>
                            <button onClick={handleChangeModeToLive} className="block text-sm text-gray-700">
                             Test Transaction
                            </button>
                            <button onClick={updateModal} className="block text-sm text-gray-700">
                              Update
                            </button>
                            <button onClick={deleteModal} className="block text-sm text-gray-700">
                              Deactivate
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </Table>
              </Fragment>
            ) : (
              <EmptyState
                title="No Sub Account Breakdown"
                subTitle="We couldn't find any sub account to this account"
                image="/images/history.svg"
              />
            )}
          </Card>
        </div>
      </Layout>
      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <button onClick={handleDeletion} className="block text-sm text-gray-700">
          Delete
        </button>
      </Modal>


      <Modal isOpen={isUpdateOpen} onClose={closeUpdateModal}>
        <div className="">
          <form onSubmit={formik.handleSubmit}>
            <div className="grid grid-cols-2 gap-5">
              <FloatingLabelInput
                label="Merchant Name"
                id="merchant_name"
                type="text"
                htmlFor="merchant_name"
                formik={formik}
                maxLength={10}
                {...formik.getFieldProps("merchant_name")}
              />
              <FloatingLabelInput
                label="Sub Account Mode"
                id="mode"
                type="text"
                htmlFor="mode"
                formik={formik}
                maxLength={10}
                {...formik.getFieldProps("mode")}
                onChange={(e) => {
                  const value = e.target.value.toLowerCase() === 'true';
                  formik.setFieldValue('mode', value);
                }}
              />
            </div>

            <FloatingLabelInput
              label="Contact Email"
              id="contactEmail"
              type="text"
              htmlFor="contactEmail"
              formik={formik}
              {...formik.getFieldProps("contactEmail")}
            />
            <FloatingLabelInput
              label="Message"
              id="message"
              type="text"
              htmlFor="message"
              formik={formik}
              maxLength={10}
              {...formik.getFieldProps("message")}
            />
            <p>If provided, this email address will get transaction notification</p>
            <Button
              className="openSansLight text-white mt-2 text-xs p-2 rounded"
              text="Submit"
              ariaLabel="Submit"
              primary
            />
          </form>
        </div>
      </Modal>
    </>
  );
};

export default SubAccountTable;
