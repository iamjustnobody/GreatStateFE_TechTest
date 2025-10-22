import React from "react";

interface InputFieldProps {
  wrapperClassName?: string;
  inputClassName?: string;
  placeholder?: string;
  type?: string;
  onChange?: (value: string) => void;
}

export default function InputField({
  wrapperClassName = "",
  inputClassName = "",
  placeholder = "",
  type = "text",
  onChange,
}: InputFieldProps) {
  const baseField =
    "w-full p-2 pl-3 border border-gray-300 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-300 transition";

  return (
    <div className={`flex ${wrapperClassName}`}>
      <input
        type={type}
        placeholder={placeholder}
        className={`${baseField} ${inputClassName}`}
        onChange={(e) => onChange?.(e.target.value)}
      />
    </div>
  );
}
