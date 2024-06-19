import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  extraPadding?: boolean;
}

const Card = ({ children, className, extraPadding }: CardProps) => {
  return (
    <div
      className={`bg-white border border-solid border-[#F1F1F1] rounded-2xl shadow-sm cursor-pointer ${extraPadding ? "w-[648px] py-20 px-24" : "p-5"} ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
