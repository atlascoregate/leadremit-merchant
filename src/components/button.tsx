import React, { useState } from "react";
import styles from "./input.module.scss";
import Image from "next/image";

interface ButtonProps {
  text: string;
  className: string;
}

const Button: React.FC<ButtonProps> = ({ text, className }) => {
  return (
    <button type="submit" className={className}>
      {text}
    </button>
  );
};

export default Button;
