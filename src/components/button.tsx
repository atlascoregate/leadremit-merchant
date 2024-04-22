import React, { FC, MouseEvent } from "react";

interface ButtonProps {
  text: string;
  className?: string;
  ariaLabel: string;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  disabled?: any; 
  primary?: boolean;
}

const Button: FC<ButtonProps> = ({ text, className, ariaLabel, onClick, disabled, primary }) => {
  return (
    <button
      type="submit"
      className={`${primary && "flex justify-center items-center text-sm rounded-lg cursor-pointer font-medium text-white bg-primary w-full h-10"} ${className}`}
      aria-label={ariaLabel}
      onClick={onClick}
      disabled={disabled} 
    >
      {text}
    </button>
  );
};


export default Button;
