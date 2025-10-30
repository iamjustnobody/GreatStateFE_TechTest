import React from "react";
import SelectField from "../sharedUI/SelectField";
import InputField from "../sharedUI/InputField";
import { useFilterSortContext } from "../context/FilterSortContext";

export default function HeaderControls({ classname }: { classname?: string }) {
  const { state, dispatch } = useFilterSortContext();
  return (
    <div className={classname}>
      <div className="flex flex-col gap-5">
        {/* First row */}
        <div className="flex flex-col sm:flex-row gap-5 sm:gap-6">
          <SelectField
            wrapperClassName="flex-[0.35] lg:flex-[0.2]"
            options={["On Sale", "Not On Sale"]}
            iconType="chevron"
            onChange={(val) => {
              dispatch({ type: "SET_ON_SALE", payload: val });
            }}
          />
          <InputField
            wrapperClassName="flex-[0.65] lg:flex-[0.8]"
            placeholder="Search books, authors, etc."
            onChange={(val) => dispatch({ type: "SET_SEARCH", payload: val })}
          />
        </div>

        {/* Second row */}
        <div className="flex flex-col sm:flex-row gap-5 sm:gap-6">
          <SelectField
            wrapperClassName="flex-[0.35] lg:flex-[0.2]"
            options={["In-stock", "Not In-stock"]}
            iconType="chevron"
            onChange={(val) => {
              dispatch({ type: "SET_IN_STOCK", payload: val });
            }}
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
            onChange={(val) => dispatch({ type: "SET_SORT_BY", payload: val })}
          />
        </div>
      </div>
    </div>
  );
}
