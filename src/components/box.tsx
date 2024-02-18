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
}

const BoxComponent: React.FC<BoxProps> = ({
  imageUrl1,
  headerText,
  descriptionText,
  firstItem,
  secondItem,
  thirdItem,
  imageUrl2,
}) => {
  return (
    <div className="box-container flex">
      <Image
        src={imageUrl1}
        alt="Image 1"
        className="box-image"
        width={24}
        height={0}
        priority
      />

      <div>
        <h6>{headerText}</h6>
        <h6>{descriptionText}</h6>
        <ul>
          <li>{firstItem}</li>
          <li>{secondItem}</li>
          <li>{thirdItem}</li>
        </ul>
      </div>
      <Image
        src={imageUrl2}
        alt="Image 1"
        className="box-image"
        width={24}
        height={0}
        priority
      />
    </div>
  );
};

export default BoxComponent;
