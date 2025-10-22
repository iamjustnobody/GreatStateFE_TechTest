import React from "react";
import { ChevronDown } from "lucide-react";

interface SelectFieldProps {
  wrapperClassName?: string; // outer div (flex control)
  innerClassName?: string; // inner wrapper div
  selectClassName?: string; // select element class
  options: string[];
  iconType?: "chevron" | "arrow";
  onChange?: (value: string) => void;
}

export default function SelectField({
  wrapperClassName = "",
  innerClassName = "",
  selectClassName = "",
  options,
  iconType = "arrow",
  onChange,
}: SelectFieldProps) {
  const baseField =
    "w-full p-2 pl-3 pr-8 border border-gray-300 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-300 transition appearance-none";
  const selectWrapper = `relative w-full ${
    iconType === "arrow"
      ? "after:content-['▼'] after:text-gray-500 after:absolute after:right-3 after:top-1/2 after:-translate-y-1/2 after:pointer-events-none"
      : ""
  }`;

  return (
    <div className={`flex ${wrapperClassName}`}>
      <div className={`${selectWrapper} ${innerClassName}`}>
        <select
          className={`${baseField} ${selectClassName}`}
          onChange={(e) => onChange?.(e.target.value)}
        >
          {options.map((opt) => (
            <option key={opt}>{opt}</option>
          ))}
        </select>

        {iconType === "chevron" && (
          <ChevronDown
            size={18}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
          />
        )}
      </div>
    </div>
  );
}
