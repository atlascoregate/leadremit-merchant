import React, { FC, useState } from "react";
import PropTypes from "prop-types";
import Image from "next/image";
import Button from "./button";

interface InputProps {
  type: string;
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
  showPasswordToggle = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword((prevState) => !prevState);
  };

  return (
    <div className="appInput">
      <label>{label}</label>
      <input
        type={showPassword && type === "password" ? "text" : type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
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

Input.propTypes = {
  type: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  placeholder: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  showPasswordToggle: PropTypes.bool,
};

export default Input;
