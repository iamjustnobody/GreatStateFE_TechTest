import { Star } from "lucide-react";
import React from "react";

interface FilterOptionProps {
  label: string;
  type?: "checkbox" | "radio" | "labelOnly";
  selected?: boolean;
  onClick?: () => void;
  iconStars?: number;
}

export default function FilterOption({
  label,
  type = "checkbox",
  selected = false,
  onClick,
  iconStars,
}: FilterOptionProps) {
  const baseClasses =
    "block text-sm cursor-pointer select-none transition-colors duration-150";

  if (type === "labelOnly") {
    // For Genre & Star
    return (
      <label
        onClick={onClick}
        className={`${baseClasses} px-2 py-1 rounded-sm ${
          selected
            ? "bg-white text-gray-900"
            : "bg-transparent text-gray-600 hover:text-gray-800"
        } flex items-center space-x-1`}
      >
        {iconStars ? (
          <span className="flex">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star
                key={i}
                size={16}
                className={
                  i <= iconStars
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }
              />
            ))}
          </span>
        ) : (
          label
        )}
      </label>
    );
  }

  // For checkbox/radio options
  return (
    <label
      className={`${baseClasses} flex items-center space-x-2 text-gray-700 px-2 py-0.5`}
    >
      <input
        type={type}
        checked={selected}
        onChange={onClick}
        className={`w-4 h-4 appearance-none border border-gray-300 rounded-sm checked:bg-yellow-400 checked:border-transparent focus:ring-0`}
      />
      <span>{label}</span>
    </label>
  );
}
