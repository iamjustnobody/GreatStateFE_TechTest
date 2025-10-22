import React from "react";

interface FilterSectionProps {
  title: string;
  children: React.ReactNode;
}

export default function FilterSection({ title, children }: FilterSectionProps) {
  return (
    <div className="mb-4 lg:block flex">
      <h3 className="text-lg font-medium mb-2.5 text-gray-800 px-2 w-2/4 lg:w-full text-left">
        {title}
      </h3>
      <div className="flex flex-col space-y-2 items-start">{children}</div>
    </div>
  );
}
