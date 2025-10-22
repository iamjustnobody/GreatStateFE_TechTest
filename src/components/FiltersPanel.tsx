import React, { useState } from "react";
import FilterSection from "../sharedUI/FilterSection";
import FilterOption from "../sharedUI/FilterOption";
import { Star } from "lucide-react";

const genres = [
  "Fiction",
  "Non-Fiction",
  "Children’s",
  "Biography",
  "Education",
  "Graphic Novels",
];
const stars = ["⭐", "⭐⭐", "⭐⭐⭐", "⭐⭐⭐⭐", "⭐⭐⭐⭐⭐"];
const offers = ["Deals", "Order Now"];
const formats = ["Hardcover", "Paperback"];
const languages = ["English", "French"];

export default function FiltersPanel() {
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedStar, setSelectedStar] = useState<string | null>(null);
  const [selectedOffers, setSelectedOffers] = useState<string[]>([]);
  const [selectedFormats, setSelectedFormats] = useState<string[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);

  const toggleMulti = (value: string, setter: any, current: string[]) => {
    setter(
      current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value]
    );
  };

  return (
    // <div className="p-4 flex sm:flex-col gap-0 flex-wrap">
    <div className="p-4 flex flex-col gap-0">
      {/* Genre - labelOnly, multi-select */}
      <FilterSection title="Genre">
        {genres.map((g) => (
          <FilterOption
            key={g}
            label={g}
            type="labelOnly"
            selected={selectedGenres.includes(g)}
            onClick={() => toggleMulti(g, setSelectedGenres, selectedGenres)}
          />
        ))}
      </FilterSection>

      {/* Star - labelOnly, single-select */}
      {/* <FilterSection title="Rating">
        {stars.map((s) => (
          <FilterOption
            key={s}
            label={s}
            type="labelOnly"
            selected={selectedStar === s}
            onClick={() => setSelectedStar(selectedStar === s ? null : s)}
          />
        ))}
      </FilterSection> */}
      <FilterSection title="Rating">
        {[5, 4, 3, 2, 1].map((count) => (
          <FilterOption
            key={count}
            type="labelOnly"
            iconStars={count}
            selected={selectedStar === String(count)}
            onClick={() =>
              setSelectedStar(
                selectedStar === String(count) ? null : String(count)
              )
            }
            label={""}
          />
        ))}
      </FilterSection>

      {/* Offers - checkbox */}
      <FilterSection title="Offers & Savings">
        {offers.map((o) => (
          <FilterOption
            key={o}
            label={o}
            type="checkbox"
            selected={selectedOffers.includes(o)}
            onClick={() => toggleMulti(o, setSelectedOffers, selectedOffers)}
          />
        ))}
      </FilterSection>

      {/* Format - checkbox */}
      <FilterSection title="Format">
        {formats.map((f) => (
          <FilterOption
            key={f}
            label={f}
            type="checkbox"
            selected={selectedFormats.includes(f)}
            onClick={() => toggleMulti(f, setSelectedFormats, selectedFormats)}
          />
        ))}
      </FilterSection>

      {/* Language - checkbox */}
      <FilterSection title="Language">
        {languages.map((l) => (
          <FilterOption
            key={l}
            label={l}
            type="checkbox"
            selected={selectedLanguages.includes(l)}
            onClick={() =>
              toggleMulti(l, setSelectedLanguages, selectedLanguages)
            }
          />
        ))}
      </FilterSection>
    </div>
  );
}

export function StarRatingSection() {
  const [selected, setSelected] = useState<number | null>(null);

  const handleSelect = (num: number) => {
    setSelected((prev) => (prev === num ? null : num));
  };

  return (
    <div className="mb-4">
      <h3 className="text-sm font-semibold text-gray-700 mb-2">Rating</h3>
      <div className="flex flex-col gap-2">
        {[5, 4, 3, 2, 1].map((num) => (
          <div
            key={num}
            onClick={() => handleSelect(num)}
            className={`flex items-center cursor-pointer border rounded-md px-3 py-1 transition
              ${
                selected === num
                  ? "bg-white border-gray-400"
                  : "bg-gray-50 border-gray-300 hover:bg-gray-100"
              }`}
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={16}
                className={`${
                  i < num ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                }`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
