import { ReactElement, useState } from "react";
import Layout from "@/components/layout";
import ProfileTab from "@/components/settings/profileTab";
import SecurityTab from "@/components/settings/securityTab";
import ApiKeysTab from "@/components/settings/apiKeysTab";
import ManageUserTab from "@/components/settings/manageUserTab";
import WebPageTitle from "@/components/WebPageTitle";

const tabs = [
  {
    id: 1,
    title: "Profile Info",
  },
  {
    id: 2,
    title: "Security",
  },
  {
    id: 3,
    title: "API Keys",
  },
  {
    id: 4,
    title: "Manage Users",
  },
];

interface TabMapping {
  [key: number]: ReactElement;
}

const Settings = () => {
  const [activeTab, setActiveTab] = useState(1);

  const settingsTabMap: TabMapping = {
    1: <ProfileTab />,
    2: <SecurityTab />,
    3: <ApiKeysTab />,
    4: <ManageUserTab />,
  };

  const selectedTab = settingsTabMap[activeTab];

  return (
    <Layout pageTitle="Settings" icon="settings">
      <WebPageTitle title="Settings | Sarepay Merchant Portal" />
      <div className="px-32 mt-16">
        <h2 className="text-3xl font-semibold">Settings</h2>
        <p className="font-normal pt-1">Manage your preferences</p>

        <div className="flex items-center gap-10 mt-7 border-b border-solid border-grey-200 cursor-pointer">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              className={`text-sm ${
                activeTab === tab.id &&
                "border-b-[3px] border-solid border-primary"
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.title}
            </div>
          ))}
        </div>

        <div className="mt-7">
          {selectedTab}
        </div>
      </div>
    </Layout>
  );
};

export default Settings;
