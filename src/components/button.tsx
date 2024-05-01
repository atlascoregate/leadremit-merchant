import React, { FC, MouseEvent } from "react";

interface ButtonProps {
  text: string;
  className?: string;
  ariaLabel: string;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  disabled?: any;
  primary?: boolean;
  plain?: boolean;
}

const Button: FC<ButtonProps> = ({
  text,
  className,
  ariaLabel,
  onClick,
  disabled,
  primary,
  plain,
}) => {
  return (
    <button
      type="submit"
      className={`${
        primary &&
        "flex justify-center items-center text-sm rounded-lg cursor-pointer disabled:cursor-no-drop disabled:bg-disabled disabled:text-[#999] text-white bg-primary w-full h-[60px]"
      } ${
        plain &&
        "flex justify-center items-center text-sm rounded-lg cursor-pointer text-primary border border-primary w-full h-[60px]"
      } ${className}`}
      aria-label={ariaLabel}
      onClick={onClick}
      disabled={disabled}
    >
      {text}
    </button>
  );
};

export default Button;
