import FilterOption from "../sharedUI/FilterOption";

function renderSelectOptions(
  options: string[],
  type: "checkbox" | "radio" | "labelOnly",
  selected: string[] | string | null,
  setter: any,
  multi = false
) {
  const handleClick = (value: string) => {
    if (multi) {
      setter((prev: string[]) =>
        prev.includes(value)
          ? prev.filter((v) => v !== value)
          : [...prev, value]
      );
    } else {
      setter((prev: string | null) => (prev === value ? null : value));
    }
  };

  return options.map((opt) => (
    <FilterOption
      key={opt}
      label={opt}
      type={type}
      selected={
        Array.isArray(selected) ? selected.includes(opt) : selected === opt
      }
      onClick={() => handleClick(opt)}
    />
  ));
}
