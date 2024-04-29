import { ChangeEvent } from "react"


type FloatingLabelInputProps = {
  name: string,
  label: string,
  onChange: (e: ChangeEvent<HTMLInputElement>) => void,
  id: string,
  type: string,
  htmlFor: string,
  value: string,
}


const FloatingLabelInput: React.FC<FloatingLabelInputProps> = ({ name, label, id, type, htmlFor, value, onChange }) => {
  return (
    <div className="relative w-full mr-2">
      <input
        name={name}
        type={type}
        id={id}
        value={value}
        onChange={onChange}
        className={`mb-5 tracking-body-large w-full h-16 px-2 text-base text-gray-900 bg-transparent rounded-[4px] border-[1px] border-[#CAC4D0] focus:outline-none focus:border-[#6750A4] peer`}
        required
      />
      <label
        htmlFor={htmlFor}
        className={`absolute text-base text-[#49454F] peer-focus:text-[#6750A4] duration-300 top-2 z-10 origin-[0] bg-white px-2 start-1 hover:cursor-text ${value ? "top-[-0.25rem] scale-50 -translate-y-2" : "scale-75 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-[-0.25rem] peer-focus:scale-50 peer-focus:-translate-y-2"
          }`}
      >
        {label}
      </label>
    </div>
  );
};

export default FloatingLabelInput;