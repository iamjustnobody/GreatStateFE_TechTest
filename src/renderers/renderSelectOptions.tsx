import FilterOption from "../sharedUI/FilterOption";

export function renderSelectOptions({
  options,
  type,
  selected,
  setter,
  multi = false,
  onSelect,
}: {
  options: string[];
  type: "checkbox" | "radio" | "labelOnly";
  selected: string[] | string | null;
  setter?: any;
  onSelect?: (value?: string) => void;
  multi?: boolean;
}) {
  const handleClick = (value: string) => {
    if (onSelect) {
      onSelect(value);
      return;
    }
    if (multi) {
      setter &&
        setter((prev: string[]) =>
          prev.includes(value)
            ? prev.filter((v) => v !== value)
            : [...prev, value]
        );
    } else {
      setter &&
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
