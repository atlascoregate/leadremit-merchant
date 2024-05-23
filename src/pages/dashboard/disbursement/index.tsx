import React, { useEffect, Fragment, useState } from "react";
import Layout from "@/components/layout/dashboard-layout";
import Table from "@/components/table";
import Image from "next/image";
import Button from "@/components/button";
import Card from "@/components/Card";
import EmptyState from "@/components/EmptyState";
import useDisbursement from "@/stores/useDisbursement";
import { useRouter } from "next/router";
import Dropdown from "@/components/Dropdown";
import Filter from "@/components/Filter";

const DisbursementHistory = () => {
  const { getDisbursementHistory, getDisbursementHistoryLoading, setDisbursementHistoryLoading,disbursements } = useDisbursement();
  const [filter, setFilter] = useState({
    search:"",
    startDate:"",
    endDate:"",
    export:"",
  })
  const router = useRouter();
  const [showFilter, setShowFilter] = useState(false);
  const handleChange = (e: any) => {
    setFilter({...filter,search:e.target.value});
  };
  const handleDateRange = (startDate:any,endDate:any) => {
    setFilter({...filter,startDate,endDate});
  };
  // const handleExport = (export:any) => {
  //   setFilter({...filter,export});
  // };
 

  const columns = [
    "s/n",
    "disbursement id",
    "amount",
    "balance before",
    "current balance",
    "status",
    "created at",
    "action"
  ];

  useEffect(() => {
    setDisbursementHistoryLoading(true)
    getDisbursementHistory({search:filter.search,end_date:filter.endDate,start_date:filter.startDate,export:filter.export})
  }, [filter.search,filter.startDate,filter.endDate,filter.export])

  return (
    <Layout pageTitle="Disbursement History" icon="/images/dashboard/logout.svg">
      <div className="">
        <h2 className="text-xl font-semibold">Manage Disbursement History</h2>
        <p className="text-sm pt-3 pb-5">
          Manage Disbursement History within your companys
        </p>
        <Card>
          {getDisbursementHistoryLoading.isLoading ? (
            <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-white opacity-75 z-50"></div>
          ) : getDisbursementHistoryLoading.transactions?.length !== 0 ? (
            <Fragment>
              <div className="flex justify-between pb-5">
                <div className="relative">
                  <input
                    type="text"
                    id="searchInput"
                    name="searchInput"
                    placeholder="Search by status"
                    onChange={handleChange}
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
                {disbursements?.map((item: any, index: number) => (
                  <tr key={index} className="border-b last:border-none border-grey-200">
                    <td className="text-sm px-5 py-6">{index + 1}</td>
                    <td className="text-sm px-5 py-6">{item.reference}</td>
                    <td className="text-sm px-5 py-6">{item.amount}</td>
                    <td className="text-sm px-5 py-6">{item.balance_before}</td>
                    <td className="text-sm px-5 py-6">{item.current_balance}</td>
                    <td className="text-sm px-5 py-6">{item.status}</td>
                    <td className="text-sm px-5 py-6">{item.created_at}</td>
                    <td
                      className="text-sm px-5 py-6"
                      onClick={() => {
                        router.push(
                          `/dashboard/disbursement/${item.id}`
                        );

                      }
                      }
                    >
                      <Image
                        src="/images/eye-on-dark.svg"
                        className="cursor-pointer"
                        alt="Eye Icon"
                        width={24}
                        height={24}
                        priority
                      />
                    </td>
                  </tr>
                ))}
              </Table>
            </Fragment>
          ) : (
            <EmptyState
              title="No Settlement History Breakdown"
              subTitle="We couldn't find any settlement breakdown to this account"
              image="/images/history.svg"
            />
          )}
        </Card>
      </div>
    </Layout>
  );
};

export default DisbursementHistory;
