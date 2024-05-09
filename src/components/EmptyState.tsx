import Image from "next/image";
import { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  subTitle: string;
  image: string;
  children?: ReactNode;
}
const EmptyState = ({ title, subTitle, image, children }: EmptyStateProps) => {
  return (
    <div className="flex flex-col justify-center items-center py-20 bg-white m-28">
      <Image src={image} width={119} height={119} alt="Empty state image" />
      <p className="font-semibold pt-5">{title}</p>
      <p className="py-5 text-sm">{subTitle}</p>
      {children}
    </div>
  );
};

export default EmptyState;
