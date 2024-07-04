import { useState, useRef } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import Card from "@/components/Card";
import useAuthentication from "@/stores/useAuthentication";
import { capitalizeFirstLetter, notifyError } from "@/util/utils";
import { updateProfileImage } from "@/services/settings";

const ProfileTab = () => {
  const { business_name, firstname, email, phone,avatar } = useAuthentication().user || {};
  const [updatingImage, setUpdatingImage] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleFileInputClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUpdatingImage(true);
      try {
        const response = await updateProfileImage(file);
        console.log(response,"upload image response")
      } catch (error) {
        notifyError("Error uploading image");
      } finally {
        setUpdatingImage(false);
      }
    }
  };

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
          
          <p
            onClick={handleFileInputClick}
            className={`cursor-pointer text-blue-500 ${updatingImage ? 'opacity-50 pointer-events-none' : ''}`}
          >
            {updatingImage ? 'Updating...' : 'Update'}
          </p>
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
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
