import React, {
  useState,
  useEffect,
  Fragment,
  useContext,
  ChangeEvent,
} from "react";
import Layout from "@/components/layout";
import Card from "@/components/Card";
import IconWrapper from "@/components/IconWrapper";
import Modal from "@/components/modal";
import Dropdown from "@/components/Dropdown";
import Image from "next/image";
import Button from "@/components/button";
import Table from "@/components/table";
import EmptyState from "@/components/EmptyState";
import Link from "next/link";
import useClickEvent from "@/stores/useClickEvent";
import { SharedStateContext } from "@/context/sharedState";
import { notifyError, notifySuccess } from "@/util/utils";
import TableSkeleton from "@/components/TableSkeleton";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useRouter } from "next/router";
import useSubAccount from "@/stores/useSubAccount";
import { changeModeToLive, deactivateSubAccount,getSubaccountHistory } from "@/services/sub-account";
import { useFormik } from "formik";
import { getBanks, performNameCheck } from "@/services/bank";
import FloatingLabelInput from "@/components/floating-input";
import * as Yup from "yup";
import Loader from "@/components/loader";
import useFilter from "@/stores/useFilter";
import Filter from "@/components/Filter";
import WebPageTitle from "@/components/WebPageTitle";

interface subAccountProps {
  merchant_name: string;
  mode: boolean;
  contactEmail: string;
  banks: [];
  selectedOption: string;
  accountName: string;
  message: string;
  accountNumber: string;
  percentage: string;
  isLoading: boolean;
  subAccounts: [];
  dropdownIndex: null | number;
  showFilter: boolean;
  subaccountHistory:[],
  shoSubaccounts:false,
}

const columns = [
  "s/n",
  "merchant name",
  "merchant key",
  "notify email",
  "mode",
  "message",
  "created at",
  "action",
];

const SubAccounts = () => {
  const router = useRouter();
  const { handleClick } = useClickEvent();
  const [activeId, setActiveId] = useState(0);
  const [modalType, setModalType] = useState("");
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const closeUpdateModal = () => setIsUpdateOpen(false);
  const { handleModalClick, sharedState } = useContext(SharedStateContext)!;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const closeModal = () => setIsModalOpen(false);
  const openModal = () => setIsModalOpen(true);
  const { updateSubAccountAmount } = useSubAccount();
  const [searchInput, setSearchInput] = useState('');
  const {
    searchSubaccountHistory,
  } = useSubAccount();

  const {
    filterSubaccountHistory,
    showFilter,
    toggleFilter,
    handleLoaderVisibility,
    getDisbursementHistoryLoading,
  } = useFilter();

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
      accountNumber: Yup.string()
        .required("Account number is required!")
        .min(10, "Account number must be 10 digits"),
      accountName: Yup.string().required("Account name is required!"),
      merchant_name: Yup.string().required("Merchant name is required!"),
      mode: Yup.boolean().required("Mode is required!"),
      contactEmail: Yup.string()
        .email("Invalid email format")
        .required("Contact email is required!"),
      message: Yup.string().required("Note is required!"),
      percentage: Yup.string().required("Percentage is required!"),
    }),
    validateOnMount: true,
    onSubmit: async (values, { resetForm }) => {
      updateSubaccount(resetForm);
    },
  });

  const [state, setState] = useState<subAccountProps>({
    merchant_name: "",
    mode: false,
    contactEmail: "",
    banks: [],
    selectedOption: "",
    accountName: "",
    message: "",
    accountNumber: "",
    percentage: "",
    isLoading: false,
    subAccounts: [],
    dropdownIndex: null,
    showFilter: false,
    subaccountHistory: [],
    shoSubaccounts: false,
  });

  const accountNumber = formik.values.accountNumber;

  useEffect(() => {
    fetchSubAccountHistory();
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

  const updateSubaccount = async (resetForm: () => void) => {
    setIsLoading(true);
    const payload = {
      bank_code: state.selectedOption,
      account_number: formik.values.accountNumber,
      account_name: formik.values.accountName,
      merchant_name: formik.values.merchant_name,
      mode: formik.values.mode,
      message: formik.values.message,
      percentage: formik.values.percentage,
      id: activeId,
    };
    try {
      const response = await updateSubAccountAmount(payload);
      notifySuccess(response.message);
      setIsUpdateOpen(false);
      fetchSubAccountHistory();
      resetForm();
    } catch (error) {
      setIsUpdateOpen(false);
      fetchSubAccountHistory();
      notifyError((error as Error).message);
    }
  };

  const changeModal = async (id: any, type: string) => {
    setModalType(type);
    setActiveId(id);
    setIsModalOpen(true);
  };

  const updateModal = async (id: any) => {
    setActiveId(id);
    fetchBanks();
    setIsUpdateOpen(true);
  };

  const handleDropdownToggle = (index: number | null, selectedItem: any) => {
    setState({
      ...state,
      dropdownIndex: state.dropdownIndex === index ? null : index,
    });
    handleClick(selectedItem, true);
  };

  const closeDropdown = () => {
    setState({
      ...state,
      dropdownIndex: null,
      showFilter: false,
    });
  };

  const handleModalChange = async () => {
    const payload = {
      id: activeId,
    };
    try {
      if (modalType === "live") {
        const response = await changeModeToLive(payload);
        setIsModalOpen(false);
        notifySuccess("Website is now live");
        fetchSubAccountHistory();
      } else {
        const response = await deactivateSubAccount(payload);
        setIsModalOpen(false);
        fetchSubAccountHistory();
      }
    } catch (error) {
      notifyError((error as Error).message);
      setIsModalOpen(false);
    }
  };

  const fetchSubAccountHistory = async () => {
    const response = await getSubaccountHistory();
    setState({
      ...state,
      subAccounts: response,
    });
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

  const fetchSearchedSubaccounts = async () => {
    const { subaccounts } = await searchSubaccountHistory({ search: searchInput });
    setState({ ...state, subaccountHistory: subaccounts, isLoading: false });
  };

  useEffect(() => {
    fetchSubaccountHistory();
  }, []);

  const fetchSubaccountHistory = async () => {
    handleLoaderVisibility(true);
    const subaccountHistory = await getSubaccountHistory();
    setState((prevState) => ({
      ...prevState,
      subaccountHistory,
      isLoading: false,
    }));
    handleLoaderVisibility(false);
  };

  const handleParamsChange = (event: any) => {
    setSearchInput(event.target.value);
  };

  const fetchFilteredSubaccounts = async () => {
    const { subaccounts } = await filterSubaccountHistory();
    setState((prevState) => ({
      ...prevState,
      subaccountHistory: subaccounts,
      isLoading: false,
    }));
  };

  useEffect(() => {
    if (searchInput) {
      fetchSearchedSubaccounts();
    } else {
      fetchSubaccountHistory();
    }
  }, [searchInput]);
  return (
    <Layout pageTitle="Sub Account" icon="sub-accounts">
      <WebPageTitle title="Sub accounts | Sarepay Merchant Portal" />
      {state.isLoading ? (
        <Fragment>
          <div className="grid grid-cols-3 gap-5 mb-7">
            {Array.from({ length: 3 }).map((_, index) => (
              <Card key={index} className="!rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="block pb-1 w-[60px] rounded-lg">
                    <Skeleton className="h-2.5" />
                  </span>
                  <Skeleton circle width={48} height={48} />
                </div>
                <div className="mt-6">
                  <span className="block w-[130px] rounded-lg pb-1">
                    <Skeleton className="h-2.5" />
                  </span>
                </div>
              </Card>
            ))}
          </div>
          <TableSkeleton noHeaders />
        </Fragment>
      ) : state?.subAccounts?.length === 0 ? (
        <EmptyState
          title="No Sub Account found"
          subTitle="We couldn't find any subaccount to this account"
          image="/images/dashboard/coin.svg"
        >
          <Link href="/your-business/sub-accounts/create">
            <Button
              ariaLabel="Create SubAccount"
              text="Create Sub Account"
              className="!w-44 !h-10"
              onClick={() => router.push("/your-business/sub-accounts/create")}
              primary
            />
          </Link>
        </EmptyState>
      ) : (
        <Fragment>
          <h2 className="text-xl font-semibold">Manage Sub Account</h2>
          <p className="text-sm pt-3 pb-5">
            Manage sub accounts within your company
          </p>
          <Card className="mt-10">
            <div className="flex justify-between pb-5">
              <div className="flex gap-3">
              <Button
                    ariaLabel="Filter button"
                    text="Filter"
                    onClick={() => toggleFilter()}
                    className="!w-24 !h-10"
                    plain
                  />
                <Button
                  ariaLabel="Export button"
                  text="Export"
                  className="!w-24 !h-10"
                  plain
                />
              </div>

              <div className="relative">
              <input
                    type="text"
                    id="searchInput"
                    name="searchInput"
                    placeholder="Search by status"
                    onChange={handleParamsChange}
                    className="border-0 h-[40px] w-[392px] outline-none bg-[#F5F8FA] text-sm px-12 rounded-md"
                  />

                <Image
                  src="/images/search.svg"
                  width={20}
                  height={20}
                  alt="Search Icon"
                  className="absolute top-[10px] left-3"
                />
              </div>

              <Link href="/your-business/sub-accounts/create">
                <Button
                  ariaLabel="Create Sub Account"
                  text="Create Sub Account"
                  primary
                  medium
                />
              </Link>
            </div>
            <div className="relative flex justify-end -mt-4">
                <Dropdown onOpen={showFilter} onClose={toggleFilter}>
                  <Filter
                    filterCallback={fetchFilteredSubaccounts}
                    resetCallback={fetchSubaccountHistory}
                  />
                </Dropdown>
              </div>
            <Table columns={columns} className="mt-7">
              {state?.subAccounts?.map((item: any, index: number) => {
                return (
                  <tr
                    key={index}
                    className="border-b last:border-none border-grey-200"
                  >
                    <td className="text-sm px-5 py-6">{index + 1}</td>
                    <td className="text-sm px-5 py-6">{item.merchant_name || "N/A"}</td>
                    <td className="text-sm px-5 py-6">{item.merchant_key || "N/A"}</td>
                    <td className="text-sm px-5 py-6">
                      {item.email || "N/A"}
                    </td>

                    <td className="text-sm px-5 py-6">
                      {item.mode === 1 ? <p>Live</p> : <p>Not Live</p>}
                    </td>
                    <td className="text-sm px-5 py-6">{item.message || "N/A"}</td>

                    <td className="text-sm px-5 py-6">{item.created_at || "N/A"}</td>
                    <td
                      className="text-sm px-5 py-6"
                      onClick={() => handleDropdownToggle(index, item)}
                    >
                      <Image
                        src="/images/dashboard/collections/more.svg"
                        className="cursor-pointer"
                        alt="More Icon"
                        width={4}
                        height={16}
                      />

                      <div className="flex justify-end relative">
                        <Dropdown
                          onOpen={state.dropdownIndex === index}
                          onClose={closeDropdown}
                        >
                          <ul className="list-none p-0">
                            <li
                              className="flex items-center gap-2 hover:text-primary"
                              onClick={() => changeModal(item.id, "live")}
                            >
                              <IconWrapper
                                src="/images/dashboard/collections/edit.svg"
                                width={14}
                                height={14}
                                alt="Live icon"
                              />
                              <span>Live</span>
                            </li>
                            <li onClick={() => updateModal(item.id)}>
                              <IconWrapper
                                src="/images/dashboard/collections/transaction.svg"
                                width={14}
                                height={14}
                                alt="Transaction icon"
                              />
                              <span>Update</span>
                            </li>
                            <li
                              className="flex items-center gap-2 pb-5 hover:text-primary"
                              onClick={() => changeModal(item.id, "disable")}
                            >
                              <IconWrapper
                                src="/images/dashboard/collections/disable.svg"
                                width={14}
                                height={14}
                                alt="Deactivate icon"
                              />
                              <span>Deactivate</span>
                            </li>
                          </ul>
                        </Dropdown>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </Table>
          </Card>

          <Modal isOpen={isModalOpen} onClose={closeModal}>
            <div className="flex justify-center text-center">
              <div className="flex flex-col">
                <div className="flex justify-center">
                  <IconWrapper
                    src="/images/dashboard/collections/delete.svg"
                    width={94}
                    height={106}
                    alt="Delete Icon"
                  />
                </div>

                <p className="text-3xl font-bold py-2">Head up!</p>
                <p className="">
                  Are you sure you want to disable this subaccount?
                </p>

                <div className="flex justify-center items-center gap-3 mt-4">
                  <Button
                    text="Confirm"
                    ariaLabel="Confirm button"
                    onClick={() => handleModalChange()}
                    primary
                    small
                  />
                  <Button
                    text="Cancel"
                    ariaLabel="Cancel button"
                    onClick={closeModal}
                    plain
                    small
                  />
                </div>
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
                    const value = e.target.value.toLowerCase() === "true";
                    formik.setFieldValue("mode", value);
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

              <p>
                If provided, this email address will get transaction
                notification
              </p>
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
                text={isLoading ? <Loader /> : "Submit"}
                ariaLabel="Submit Button"
                disabled={isLoading}
                primary
              />
            </form>
          </Modal>
        </Fragment>
      )}
    </Layout>
  );
};

export default SubAccounts;
