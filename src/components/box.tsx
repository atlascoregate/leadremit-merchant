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
  businessType?: string;
  onClick?: any;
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
  businessType,
  onClick
}) => {
  return (
    <div onClick={onClick}>
      <div className="box-container flex justify-around mt-3 cursor-pointer">
        <div className="w-1/12 mt-2">
          <Image
            src={imageUrl1}
            alt={headerText}
            width={120}
            height={120}
            priority
          />
        </div>
        <div className="w-3/5">
          <h6 className="boxHeader mb-1">{headerText}</h6>
          <p className="boxDescription mb-3">{descriptionText}</p>
          <ol>
            <div className="flex justify-between">
              <li className="boxDescription">{firstItem}</li>
              <div className="w-1/12">
                <Image
                  src={imageUrl2}
                  alt={headerText}
                  width={14}
                  height={14}
                  priority
                />
              </div>
            </div>
            <li className="boxDescription">{secondItem}</li>
            <li className="boxDescription">{thirdItem}</li>
            <li className="boxDescription">{fourthItem}</li>
            <li className="boxDescription">{fifthItem}</li>
          </ol>
        </div>

      </div>
    </div>
  );
};

export default BoxComponent;
