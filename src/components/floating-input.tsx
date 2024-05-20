import { ChangeEvent, FocusEvent, useState } from "react";
import { FormikProps } from "formik";
import Image from "next/image";

type FloatingLabelInputProps = {
  name: string;
  label: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: FocusEvent<HTMLInputElement, Element>) => void;
  id: string;
  type: string;
  htmlFor: string;
  value?: string;
  readOnly?: boolean;
  formik?: FormikProps<any>;
  maxLength?: number | undefined;
  tooltip?: string | undefined;
};

const FloatingLabelInput: React.FC<FloatingLabelInputProps> = ({
  name,
  label,
  id,
  type,
  htmlFor,
  value,
  onChange,
  onBlur,
  readOnly,
  formik,
  maxLength,
  tooltip,
}) => {
  const errorMessage = formik && name && formik.errors[name];
  const hasError = errorMessage && formik.touched[name];

  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = (e: any) => {
    e.preventDefault();
    setShowPassword((prevState) => !prevState);
  };

  return (
    <div className="relative w-full mr-2 pb-6">
      <input
        name={name}
        type={type}
        id={id}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        className={`tracking-body-large w-full h-[60px] px-2 text-sm text-gray-900 bg-transparent rounded-md border-[1px] focus:outline-none focus:border-[#6750A4] peer ${
          hasError ? "border-danger" : "border-[#F1F1F1]"
        }`}
        readOnly={readOnly}
        maxLength={maxLength}
      />

      {/* <div className="relative">
        <input
          type="text"
          id="floating_outlined"
          className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border-1 border-black appearance-none focus:outline-none focus:ring-0 focus:border-black peer"
          placeholder=" "
        />
        <label
          htmlFor="floating_outlined"
          className="absolute text-sm text-black duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-black peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1"
        >
          Floating outlined
        </label>
      </div> */}

      {type === "password" && (
        <Image
          src={showPassword ? "/images/eye-close.svg" : "/images/eye-on.png"}
          alt={showPassword ? "Hide password" : "Show password"}
          className="absolute left-[90%] top-[20%] cursor-pointer"
          width={24}
          height={24}
          onClick={togglePasswordVisibility}
          priority
        />
      )}
      <label
        htmlFor={htmlFor}
        className={`absolute text-base text-[#49454F] peer-focus:text-[#6750A4] duration-300 top-2 z-10 origin-[0] bg-white px-2 start-1 hover:cursor-text ${
          value
            ? "top-[-0.25rem] scale-50 -translate-y-2"
            : "scale-75 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-[-0.25rem] peer-focus:scale-50 peer-focus:-translate-y-2"
        }`}
      >
        {label}
      </label>

      {tooltip && (
        <span className="text-xs text-[#797979] inline-block pt-2">
          {tooltip}
        </span>
      )}
      <div>
        {hasError && (
          <span className="text-danger inline-block text-sm font-medium pt-1">
            {typeof errorMessage === "string" && errorMessage}
          </span>
        )}
      </div>
    </div>
  );
};

export default FloatingLabelInput;
