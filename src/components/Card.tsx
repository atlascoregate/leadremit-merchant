import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

const Card = ({ children, className }: CardProps) => {
  return (
    <div
      className={`bg-white border border-solid border-[#F1F1F1] p-5 rounded-[20px] shadow-sm cursor-pointer ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
