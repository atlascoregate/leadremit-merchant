import { withRouter } from "next/router";
import Link from "next/link";
import Icon from "../icon";
import useAuthentication from "@/stores/useAuthentication";

interface ActiveLinkProps {
  router: any;
  href: string;
  icon: string | undefined;
  title: string;
}

const ActiveLink = ({ router, href, icon, title }: ActiveLinkProps) => {
  const isActive = router.pathname === href;
  const { kyc_verified_at } = useAuthentication().user || {};
  
  const handleLinkClick = (href: string, e: React.MouseEvent) => {
    const restrictedRoutes = [
      "/disbursements",
      "/collections",
      "/your-business/webhook",
      "/your-business/sub-accounts",
      "/your-business/settlement-accounts",
      "/your-business/settlement-history",
    ];

    if (restrictedRoutes.includes(href) && !kyc_verified_at) {
      e.preventDefault(); 
      router.push("/your-business/kyc-verification"); 
    }
  };
  return (
    <div className="flex items-center justify-between pr-0.5">
      <Link
        href={href}
        onClick={(e) => handleLinkClick(href, e)}
        className={`flex items-center gap-3 px-2.5 py-2.5 ${
          isActive
            ? "bg-white text-primary w-[89%] rounded-lg"
            : "text-[#a4b0c3] w-full hover:bg-white hover:bg-opacity-10 hover:rounded-lg hover:w-[89%]"
        }`}
      >
        <Icon
          name={icon}
          color={isActive ? "#164988" : "#a4b0c3"}
          className="flex items-center"
        />
        <span className="mt-0.5 font-semi-bold text-sm">{title}</span>
      </Link>
      {isActive && <div className="w-[6px] h-10 bg-white rounded-[40px]"></div>}
    </div>
  );
};

export default withRouter(ActiveLink);
