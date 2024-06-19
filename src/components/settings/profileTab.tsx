import Card from "@/components/Card";
import useAuthentication from "@/stores/useAuthentication";
import { capitalizeFirstLetter } from "@/util/utils";

const ProfileTab = () => {
  const { business_name, firstname, email, phone } = useAuthentication().user || {};

  return <div>
    <Card className="w-[477px] !rounded-xl">
      <div className="flex justify-between">
        <div>
          <span>Contact Person</span>
          <p>{capitalizeFirstLetter(firstname)}</p>
        </div>
        <div>
          <span>Business Name</span>
          <p>{capitalizeFirstLetter(business_name)}</p>
        </div>
      </div>
      <div className="flex justify-between">
        <div>
          <span>Business Email</span>
          <p>{email}</p>
        </div>
        <div>
          <span>Phone Number</span>
          <p>{phone}</p>
        </div>
      </div>
      <div className="flex justify-between">
        <div>
          <span>Country</span>
          <p>Lauda Ten</p>
        </div>
        <div>
          <span>Business ID</span>
          <p>Lauda Ten</p>
        </div>
      </div>
    </Card></div>;
};

export default ProfileTab;
