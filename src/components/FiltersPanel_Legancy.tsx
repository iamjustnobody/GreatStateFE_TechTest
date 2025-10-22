import React from "react";

const Section = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
    <h3 className="font-semibold mb-2 text-gray-700">{title}</h3>
    {children}
  </div>
);

export default function FiltersPanel_Legancy() {
  return (
    <div>
      <Section title="Genre">
        {[
          "Fiction",
          "Non-Fiction",
          "Children’s",
          "Biography",
          "Education",
          "Graphic Novels",
        ].map((g) => (
          <label key={g} className="block text-sm text-gray-600">
            <input type="checkbox" className="mr-2" /> {g}
          </label>
        ))}
      </Section>

      <Section title="Rating">
        {[5, 4, 3, 2, 1].map((r) => (
          <label key={r} className="block text-sm text-gray-600">
            <input type="radio" name="rating" className="mr-2" />{" "}
            {"⭐".repeat(r)}
          </label>
        ))}
      </Section>

      <Section title="Offers & Savings">
        {["Deals", "Order Now"].map((o) => (
          <label key={o} className="block text-sm text-gray-600">
            <input type="checkbox" className="mr-2" /> {o}
          </label>
        ))}
      </Section>

      <Section title="Format">
        {["Hardcover", "Paperback"].map((f) => (
          <label key={f} className="block text-sm text-gray-600">
            <input type="checkbox" className="mr-2" /> {f}
          </label>
        ))}
      </Section>

      <Section title="Language">
        {["English", "French"].map((l) => (
          <label key={l} className="block text-sm text-gray-600">
            <input type="checkbox" className="mr-2" /> {l}
          </label>
        ))}
      </Section>
    </div>
  );
}
