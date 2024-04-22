import { ReactNode } from "react";

interface CardProps {
    children: ReactNode;
}

const Card = ({ children }: CardProps) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm cursor-pointer">
        {children}
    </div>
  )
}

export default Card