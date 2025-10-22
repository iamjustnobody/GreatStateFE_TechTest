import React from "react";
import SelectField from "../sharedUI/SelectField";
import InputField from "../sharedUI/InputField";

export default function HeaderControls({ classname }: { classname?: string }) {
  return (
    <div className={classname}>
      <div className="flex flex-col gap-5">
        {/* First row */}
        <div className="flex flex-col sm:flex-row gap-5 sm:gap-6">
          <SelectField
            wrapperClassName="flex-[0.35] lg:flex-[0.2]"
            options={["On Sale", "Not On Sale"]}
            iconType="chevron"
          />
          <InputField
            wrapperClassName="flex-[0.65] lg:flex-[0.8]"
            placeholder="Search books, authors, etc."
          />
        </div>

        {/* Second row */}
        <div className="flex flex-col sm:flex-row gap-5 sm:gap-6">
          <SelectField
            wrapperClassName="flex-[0.35] lg:flex-[0.2]"
            options={["In-stock", "Not In-stock"]}
            iconType="chevron"
          />
          <SelectField
            wrapperClassName="flex-[0.65] lg:flex-[0.8]"
            options={[
              "Sort by Popularity (Increase)",
              "Sort by Popularity (Decrease)",
              "Sort by Price (Increase)",
              "Sort by Price (Decrease)",
            ]}
            iconType="arrow"
          />
        </div>
      </div>
    </div>
  );
}
