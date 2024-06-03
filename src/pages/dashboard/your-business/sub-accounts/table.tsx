import React, { useEffect, Fragment, useState, useRef, ChangeEvent } from "react";
import Layout from "@/components/layout/dashboard-layout";
import Table from "@/components/table";
import Image from "next/image";
import Button from "@/components/button";
import Card from "@/components/Card";
import EmptyState from "@/components/EmptyState";
import useSubAccount from "@/stores/useSubAccount";
import { useRouter } from "next/router";
import { createPopper } from '@popperjs/core';
import { changeModeToLive,deactivateSubAccount } from '@/services/sub-account';
import Modal from "@/components/modal";
import { useFormik } from "formik";
import FloatingLabelInput from "@/components/floating-input";
import * as Yup from "yup";
import { notifyError, notifySuccess } from "@/util/utils";
import { getBanks, performNameCheck } from "@/services/bank";


interface StateProps {
  merchant_name: string,
  mode: boolean,
  contactEmail: string,
  banks: [];
  selectedOption: string;
  accountName: string;
  message: string;
  accountNumber: string;
  percentage: string;
}

const SubAccountTable = () => {
  const router = useRouter();
  const btnRef = useRef(null);
  const popperRef = useRef(null);
  const [activeId, setActiveId] = useState(0);

  const [showPopper, setShowPopper] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const openUpdateModal = () => setIsUpdateOpen(true);
  const closeUpdateModal = () => setIsUpdateOpen(false);



  const [isChangeLiveModalOpen, setIsChangeLiveModalOpen] = useState(false);
  const openChangeLiveModalOpen = () => setIsChangeLiveModalOpen(true);
  const closeChangeLiveModalOpen = () => setIsChangeLiveModalOpen(false);




  const formik = useFormik({
    initialValues: {
        accountNumber: "",
        accountName: "",
        merchant_name: "",
        mode: false,
        contactEmail: "",
        message: "",
        percentage: "",
    },
    validationSchema: Yup.object().shape({
        accountNumber: Yup.string().required("Account number is required!").min(10, "Account number must be 10 digits"),
        accountName: Yup.string().required("Account name is required!"),
        merchant_name: Yup.string().required("Merchant name is required!"),
        mode: Yup.boolean().required("Mode is required!"),
        contactEmail: Yup.string().email("Invalid email format").required("Contact email is required!"),
        message: Yup.string().required("Note is required!"),
        percentage: Yup.string().required("Percentage is required!"),

    }),
    validateOnMount: true,
    onSubmit: async () => {
        updateDisbursement();
    },
});

const [state, setState] = useState<StateProps>({
    banks: [],
    selectedOption: "",
    accountNumber: "",
    accountName: "",
    merchant_name: "",
    mode: false,
    contactEmail: "",
    message: "",
    percentage: "",  
});

const accountNumber = formik.values.accountNumber;

useEffect(() => {
    fetchBanks();
}, []);

useEffect(() => {
    if (accountNumber.length === 10) {
        nameCheck();
    }
}, [accountNumber]);

const fetchBanks = async () => {
    const banks = await getBanks();
    setState({ ...state, banks });
};

const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const { value } = e.target;
    setState({ ...state, selectedOption: value });
};

const updateDisbursement = async () => {
    const payload = {
        bank_code: state.selectedOption,
        account_number: formik.values.accountNumber,
        account_name: formik.values.accountName,
        merchant_name: formik.values.merchant_name,
        mode: formik.values.mode,
        message: formik.values.message,
        percentage: formik.values.percentage,
        id:activeId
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

const nameCheck = async () => {
    const payload = {
        bank_code: state.selectedOption,
        account_number: accountNumber,
    };
    try {
        const accountName = await performNameCheck(payload);
        formik.setFieldValue("accountName", accountName);
    } catch (error: any) {
        notifyError(error.message);
    }
};

  const { getSubAccountHistory, updateSubAccountAmount, setSubAccountHistoryLoading, subaccounts } = useSubAccount();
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

 
  const handleChangeModeToLive = async () => {
    const payload = {
      id: activeId,
     
  };
  try {
      const response = await changeModeToLive(payload);
      
  } catch (error) {
  } 
  };


  const deleteModal = async (id:any) => {
    setActiveId(id)
    setIsModalOpen(true)
  };

  const updateModal = async (id:any) => {
    setActiveId(id)
    setIsUpdateOpen(true)
  };
  const changeLiveModal = async (id:any) => {
    setActiveId(id)
    setIsChangeLiveModalOpen(true)
  };
  const handleDeletion = async () => {
    const payload = {
      id: activeId,
     
  };
  try {
      const response = await deactivateSubAccount(payload);
      
  } catch (error) {
  } 
  };
  const handleFilter = (e: any) => {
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
      <Layout pageTitle="Sub Account" icon="/images/dashboard/your-business/sub-accounts.svg">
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
                      onChange={handleFilter}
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
                            <button onClick={() => changeLiveModal(item.id)} className="block text-sm text-gray-700">
                              Live
                            </button>
                            <button className="block text-sm text-gray-700">
                              Transaction
                            </button>
                            <button className="block text-sm text-gray-700">
                              Test Transaction
                            </button>
                            <button onClick={() => updateModal(item.id)} className="block text-sm text-gray-700">
                              Update
                            </button>
                            <button onClick={() => deleteModal(item.id)} className="block text-sm text-gray-700">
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
        <button onClick={() =>handleDeletion()} className="block text-sm text-gray-700">
          Delete
        </button>
      </Modal>

      <Modal isOpen={isChangeLiveModalOpen} onClose={closeChangeLiveModalOpen}>
        <div>
        <Image
                      src="/images/dashboard/your-business/green-check.svg"
                      width={20}
                      height={20}
                      alt="Search Icon"
                      className="absolute top-[10px] left-3"
                    />


                    <h1>Head Up!</h1>
                    <p>Are you sure to continue?</p>
                    <div className="flex">
                    <Button
                      ariaLabel="Confirm button"
                      text="Confirm"
                      onClick={() =>handleChangeModeToLive()}
                      className="!w-24 !h-10"
                      plain
                    />
                     <Button
                      ariaLabel="Close button"
                      text="Close"
                      onClick={() =>
                        closeChangeLiveModalOpen()
                      }
                      className="!w-24 !h-10"
                      plain
                    />
                    </div>
        </div>
      </Modal>


      <Modal isOpen={isUpdateOpen} onClose={closeUpdateModal}>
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
                            label="Percentage"
                            id="percentage"
                            type="text"
                            htmlFor="percentage"
                            formik={formik}
                            maxLength={10}
                            {...formik.getFieldProps("percentage")}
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
                
                    <p>If provided, this email address will get transaction notification</p>
                    <div className="grid grid-cols-2 gap-5 mt-5">
                        <div>
                            <label className="text-sm">Select bank</label>
                            <select
                                className="h-[60px] px-2 w-full rounded-lg border-[1px] border-[#CAC4D0] focus:border-[#6750A4] focus:outline-none text-sm mb-5"
                                onChange={handleChange}
                            >
                                <option disabled defaultValue="Select bank">
                                    Select bank
                                </option>
                                {state.banks.map((bank: any, index) => (
                                    <option key={index} value={bank.code}>
                                        {bank.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                   
                    </div>
                    <div className="grid grid-cols-2 gap-5">

                        <FloatingLabelInput
                            label="Account number"
                            id="accountNumber"
                            type="text"
                            htmlFor="accountNumber"
                            formik={formik}
                            maxLength={10}
                            {...formik.getFieldProps("accountNumber")}
                        />
                        <FloatingLabelInput
                            label="Account name"
                            id="accountName"
                            type="text"
                            htmlFor="accountName"
                            formik={formik}
                            {...formik.getFieldProps("accountName")}
                            readOnly
                        />
                    </div>
                    <FloatingLabelInput
                        label="Message"
                        id="message"
                        type="text"
                        htmlFor="message"
                        formik={formik}
                        maxLength={10}
                        {...formik.getFieldProps("message")}
                    />
                    <Button
                        className="openSansLight text-white mt-2 text-xs p-2 rounded"
                        text="Submit"
                        ariaLabel="Submit"
                        primary
                    />
                </form>
      </Modal>
    </>
  );
};

export default SubAccountTable;
