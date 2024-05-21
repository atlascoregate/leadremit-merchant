import { ChangeEvent, FocusEvent } from "react";
import { FormikProps } from "formik";

type FloatingLabelInputProps = {
  name: string;
  label: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: FocusEvent<HTMLInputElement, Element>) => void;
  id: string;
  className?: string;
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
  className,
}) => {
  const errorMessage = formik && name && formik.errors[name];
  const hasError = errorMessage && formik.touched[name];

  return (
<div className={`relative w-full mr-2 pb-5 ${className}`}>
      <input
        name={name}
        type={type}
        id={id}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        className={`tracking-body-large w-full h-[60px] px-2 text-sm text-gray-900 bg-transparent rounded-lg border-[1px] border-[#CAC4D0] focus:outline-none focus:border-[#6750A4] peer`}
        readOnly={readOnly}
        maxLength={maxLength}
        required
      />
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
