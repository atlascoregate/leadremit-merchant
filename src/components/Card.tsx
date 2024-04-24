import { ReactNode } from "react";

interface CardProps {
    children: ReactNode;
    className?: string;
}

const Card = ({ children, className }: CardProps) => {
  return (
    <div className={`bg-white p-5 rounded-xl shadow-sm cursor-pointer ${className}`}>
        {children}
    </div>
  )
}

export default Card