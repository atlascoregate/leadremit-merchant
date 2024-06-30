import Card from "@/components/Card";
import useAuthentication from "@/stores/useAuthentication";
import { capitalizeFirstLetter } from "@/util/utils";
import Image from "next/image";

const ProfileTab = () => {
  const { business_name, firstname, email, phone } = useAuthentication().user || {};

  return (
      <Card className="w-[477px] !rounded-xl">
        <div className="flex flex-col space-y-4 p-4">
          <div>
            <Image
              src="/images/dashboard/avatar.avif"
              alt="Profile Picture"
              width={100}
              height={100}
              className="rounded-full"
              priority
            />
          </div>
          <div className="flex justify-between">
            <div className="w-1/2 pr-2">
              <span className="block font-medium">Contact Person</span>
              <p className="font-thin">{capitalizeFirstLetter(firstname) || "N/A "}</p>
            </div>
            <div className="w-1/2 pl-2">
              <span className="block font-medium">Business Name</span>
              <p className="font-thin">{capitalizeFirstLetter(business_name) || "N/A"}</p>
            </div>
          </div>
          <div className="flex justify-between">
            <div className="w-1/2">
              <span className="block font-medium">Phone Number</span>
              <p className="font-thin">{phone || "N/A"}</p>
            </div>
            <div className="w-1/2 pl-2">
              <span className="block font-medium">Business Email</span>
              <p className="font-thin">{email || "N/A"}</p>
            </div>
          </div>
          <div className="flex justify-between">
            <div className="w-1/2 pr-2">
              <span className="block font-medium">Country</span>
              <div className="flex">
                <Image
                  src="/images/nigeria.svg"
                  width={20}
                  height={20}
                  alt="Nigeria Icon"
                />
                <p className="font-thin">Nigeria</p>
              </div>
            </div>
            <div className="w-1/2 pl-2">
              <span className="block font-medium">Business Id</span>
              <p className="font-thin">62f38ea6ad0e294bcdb795f6</p>
            </div>
          </div>
        </div>
      </Card>
  );
};

export default ProfileTab;
