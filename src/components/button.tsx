import React, { FC, MouseEvent } from "react";

interface ButtonProps {
  text: string;
  className?: string;
  ariaLabel: string;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean; 
}

const Button: FC<ButtonProps> = ({ text, className, ariaLabel, onClick, disabled }) => {
  return (
    <button
      type="submit"
      className={className}
      aria-label={ariaLabel}
      onClick={onClick}
      disabled={disabled} 
    >
      {text}
    </button>
  );
};


export default Button;
