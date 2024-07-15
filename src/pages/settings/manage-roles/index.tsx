"use client";

import React, { useEffect, Fragment, useState } from "react";
import Layout from "@/components/layout";
import Table from "@/components/table";
import Image from "next/image";
import Button from "@/components/button";
import Card from "@/components/Card";
import { useRouter } from "next/router";
import EmptyState from "@/components/EmptyState";
import TableSkeleton from "@/components/TableSkeleton";
import { getRoles } from "@/services/settings";
import Link from "next/link";
import useClickEvent from "@/stores/useClickEvent";
import WebPageTitle from "@/components/WebPageTitle";
import { notifyError } from "@/util/utils";

interface StateProps {
  isLoading: boolean;
  roles: any[];
}

const ManageRoles = () => {
  const router = useRouter();
  const { handleClick } = useClickEvent();

  const [state, setState] = useState<StateProps>({
    isLoading: true,
    roles: [],
  });

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    try {
      const roles = await getRoles();
      setState({ ...state, roles });
    } catch (error: any) {
      notifyError(error.message);
    } finally {
      setState((prevState) => ({
        ...prevState,
        isLoading: false,
      }));
    }
  };

  const columns = [
    "s/n",
    "role name",
    "date created",
    "no of user",
    "permission count",
    "action",
  ];

  return (
    <Layout pageTitle="Manage Roles" icon="person">
      <WebPageTitle title="Manage Roles | Sarepay Merchant Portal" />
      {state.isLoading ? (
        <TableSkeleton />
      ) : state.roles?.length !== 0 ? (
        <Fragment>
          <Image
            src="/images/arrow-back.svg"
            className="cursor-pointer"
            width={36}
            height={36}
            onClick={() => router.back()}
            alt="back icon"
          />
          <h2 className="text-xl pt-5 font-semibold">Manage roles</h2>
          <p className="text-sm pt-3 pb-5">Manage roles within your company</p>

          <Card>
            <div className="flex justify-between pb-5">
              <div className="flex gap-3">
                <Button
                  ariaLabel="Filter button"
                  text="Filter"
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

              <Link href="/settings/add-role">
                <Button
                  ariaLabel="Create Role"
                  text="Create New Role"
                  primary
                  medium
                />
              </Link>
            </div>
            <Table columns={columns} className="mt-7">
              {state.roles?.map((item: any, index: number) => (
                <tr
                  key={index}
                  className="border-b last:border-none border-grey-200"
                >
                  <td className="text-sm px-5 py-6">{index + 1}</td>
                  <td className="text-sm px-5 py-6">{item.name}</td>
                  <td className="text-sm px-5 py-6">{item.created_at}</td>
                  <td className="text-sm px-5 py-6">{item.no_of_users}</td>
                  <td className="text-sm px-5 py-6">
                    {item.permissions.length}
                  </td>
                  <td
                    className="text-sm px-5 py-6"
                    onClick={() => {
                      handleClick(item);
                    }}
                  >
                    <Link
                      href={`/settings/manage-roles/${item.id}`}
                      className="underline-animation text-primary"
                    >
                      {" "}
                      View permissions
                    </Link>
                  </td>
                </tr>
              ))}
            </Table>
          </Card>
        </Fragment>
      ) : (
        <Fragment>
          <Image
            src="/images/arrow-back.svg"
            className="cursor-pointer"
            width={36}
            height={36}
            onClick={() => router.back()}
            alt="back icon"
          />
          <EmptyState
            title="No Roles Created"
            subTitle="We couldn't find any roles created on this account"
            iconName="person"
          >
            <Link href="/settings/add-role">
              <Button
                ariaLabel="Create Role"
                text="Create New Role"
                primary
                medium
              />
            </Link>
          </EmptyState>
        </Fragment>
      )}
    </Layout>
  );
};

export default ManageRoles;
