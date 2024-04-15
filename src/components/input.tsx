import React, { FC, useState } from "react";
import PropTypes from "prop-types";
import Image from "next/image";

interface InputProps {
  type: string;
  name: string;
  className: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  showPasswordToggle?: boolean;
}

const Input: FC<InputProps> = ({
  type,
  placeholder,
  value,
  onChange,
  label,
  className,
  name,
  showPasswordToggle = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = (e:any) => {
    e.preventDefault()
    setShowPassword((prevState) => !prevState);
  };

  return (
    <div className={className}>
      <label>{label}</label>
      <input
        type={showPassword && type === "password" ? "text" : type}
        placeholder={placeholder}
        value={value}
        name={name}
        onChange={(e:any) => onChange(e)}
      />
      {showPasswordToggle && type === "password" && (
        <button onClick={togglePasswordVisibility}>
          <Image
            src={showPassword ? "/images/eye-close.svg" : "/images/eye-on.png"}
            alt={showPassword ? "Hide password" : "Show password"}
            className="eye-icon"
            width={24}
            height={24}
            priority
          />
        </button>
      )}
    </div>
  );
};

export default Input;
