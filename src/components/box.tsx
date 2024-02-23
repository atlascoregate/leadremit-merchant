import React from "react";
import Image from "next/image";

interface BoxProps {
  imageUrl1: string;
  imageUrl2: string;
  headerText: string;
  descriptionText: string;
  firstItem: string;
  secondItem: string;
  thirdItem: string;
  fourthItem?: string;
  fifthItem?: string;
}

const BoxComponent: React.FC<BoxProps> = ({
  imageUrl1,
  headerText,
  descriptionText,
  firstItem,
  secondItem,
  thirdItem,
  fourthItem,
  fifthItem,
  imageUrl2,
}) => {
  return (
    <div className="box-container flex justify-between mt-3">
      <div className="w-1/12">
        <Image
          src={imageUrl1}
          alt={headerText}
          className="box-image"
          width={24}
          height={24}
          priority
        />
      </div>
      <div className="w-3/5">
        <h6 className="boxHeader mb-5">{headerText}</h6>
        <p className="boxDescription mb-3">{descriptionText}</p>
        <ul>
          <li className="boxDescription">{firstItem}</li>
          <li className="boxDescription">{secondItem}</li>
          <li className="boxDescription">{thirdItem}</li>
          <li className="boxDescription">{fourthItem}</li>
          <li className="boxDescription">{fifthItem}</li>
        </ul>
      </div>
      <div className="w-1/12">
        <Image
          src={imageUrl2}
          alt={headerText}
          className="box-image"
          width={24}
          height={24}
          priority
        />
      </div>
    </div>
  );
};

export default BoxComponent;
