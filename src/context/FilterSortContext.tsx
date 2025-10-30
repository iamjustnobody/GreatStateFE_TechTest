import React, { createContext, useReducer, useContext, useEffect } from "react";
import {
  filterSortReducer,
  initialFilterSortState,
  type FilterSortState,
  type FilterSortAction,
} from "./FilterSortReducer";
import { useSearchParams } from "react-router-dom"; // using React Router

interface FilterSortContextValue {
  state: FilterSortState;
  dispatch: React.Dispatch<FilterSortAction>;
}

const FilterSortContext = createContext<FilterSortContextValue | undefined>(
  undefined
);

export function FilterSortProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [state, dispatch] = useReducer(
    filterSortReducer,
    initialFilterSortState
  );

  // ✅ Load from URL on first mount
  useEffect(() => {
    const params = Object.fromEntries(searchParams.entries());
    if (params.genres) {
      dispatch({ type: "SET_GENRES", payload: params.genres.split(",") });
    }
    if (params.star) dispatch({ type: "SET_STAR", payload: params.star });
    if (params.search) dispatch({ type: "SET_SEARCH", payload: params.search });
    if (params.offers) {
      dispatch({ type: "SET_OFFERS", payload: params.offers.split(",") });
    }
    if (params.formats)
      dispatch({ type: "SET_FORMATS", payload: params.formats.split(",") });
    if (params.languages)
      dispatch({ type: "SET_LANGUAGES", payload: params.languages.split(",") });
    if (params.onSale) {
      dispatch({ type: "SET_ON_SALE", payload: params.onSale });
    }
    if (params.inStock)
      dispatch({ type: "SET_IN_STOCK", payload: params.inStock });
    if (params.sortBy)
      dispatch({ type: "SET_SORT_BY", payload: params.sortBy });
  }, []);

  // ✅ Update URL when state changes
  useEffect(() => {
    const params = new URLSearchParams();
    if (state.genres.length) params.set("genres", state.genres.join(","));
    if (state.star) params.set("star", state.star);
    if (state.search) params.set("search", state.search);
    if (state.onSale) params.set("onSale", state.onSale);
    if (state.inStock) params.set("inStock", state.inStock);
    if (state.sortBy) params.set("sortBy", state.sortBy);
    if (state.offers.length) params.set("offers", state.offers.join(","));
    if (state.formats.length) params.set("formats", state.formats.join(","));
    if (state.languages.length)
      params.set("languages", state.languages.join(","));

    const newQuery = params.toString();
    const curQuery = searchParams.toString();

    if (newQuery !== curQuery) setSearchParams(params);
  }, [state]);

  return (
    <FilterSortContext.Provider value={{ state, dispatch }}>
      {children}
    </FilterSortContext.Provider>
  );
}

export function useFilterSortContext() {
  const context = useContext(FilterSortContext);
  if (!context)
    throw new Error(
      "useFilterSortContext must be used within FilterSortProvider"
    );
  return context;
}
