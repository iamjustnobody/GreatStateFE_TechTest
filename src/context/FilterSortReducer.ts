export interface FilterSortState {
  genres: string[];
  star: string | null;
  offers: string[];
  formats: string[];
  languages: string[];
  onSale: string;
  inStock: string;
  sortBy: string;
  search: string;
}

export type FilterSortAction<
  K extends keyof FilterSortState = keyof FilterSortState
> =
  | { type: "SET_GENRES"; payload: string[] }
  | { type: "SET_STAR"; payload: string | null }
  | { type: "SET_OFFERS"; payload: string[] }
  | { type: "SET_FORMATS"; payload: string[] }
  | { type: "SET_LANGUAGES"; payload: string[] }
  | { type: "SET_ON_SALE"; payload: string }
  | { type: "SET_IN_STOCK"; payload: string }
  | { type: "SET_SORT_BY"; payload: string }
  | { type: "SET_SEARCH"; payload: string }
  | { type: "SET_FIELD"; field: K; payload: FilterSortState[K] }
  // | { type: "TOGGLE_FIELD"; field: K;payload: FilterSortState[K] extends Array<any> ? any : never };
  | {
      type: "TOGGLE_FIELD";
      field: K;
      payload: FilterSortState[K] extends (infer U)[] ? U : FilterSortState[K];
    };

export const initialFilterSortState: FilterSortState = {
  genres: [],
  star: null,
  offers: [],
  formats: [],
  languages: [],
  onSale: "On Sale",
  inStock: "In-stock",
  sortBy: "Sort by Popularity (Increase)",
  search: "",
};

export function filterSortReducer(
  state: FilterSortState,
  action: FilterSortAction
): FilterSortState {
  switch (action.type) {
    case "SET_GENRES":
      return { ...state, genres: action.payload };
    case "SET_STAR":
      return { ...state, star: action.payload };
    case "SET_OFFERS":
      return { ...state, offers: action.payload };
    case "SET_FORMATS":
      return { ...state, formats: action.payload };
    case "SET_LANGUAGES":
      return { ...state, languages: action.payload };
    case "SET_ON_SALE":
      return { ...state, onSale: action.payload };
    case "SET_IN_STOCK":
      return { ...state, inStock: action.payload };
    case "SET_SORT_BY":
      return { ...state, sortBy: action.payload };
    case "SET_SEARCH":
      return { ...state, search: action.payload };
    case "SET_FIELD":
      return { ...state, [action.field]: action.payload };
    case "TOGGLE_FIELD": {
      const curValue = state[action.field];
      const newValue = action.payload;

      if (Array.isArray(curValue)) {
        const exists = curValue.includes(newValue as any);
        return {
          ...state,
          [action.field]: exists
            ? (curValue as any).filter((v: any) => v !== newValue)
            : [...(curValue as any), newValue],
        };
      }
      if (typeof curValue === "string" || curValue === null) {
        return {
          ...state,
          [action.field]: curValue === newValue ? null : newValue,
        };
      }
      if (typeof curValue === "boolean") {
        return {
          ...state,
          [action.field]: !curValue,
        };
      }
      // return state;
      return { ...state, [action.field]: newValue };
    }
    default:
      return state;
  }
}
