import { useEffect } from "react";
import { useFilterSortContext } from "../context/FilterSortContext";

export function useFilterSort() {
  const { state } = useFilterSortContext();

  useEffect(() => {
    async function fetchBooks() {}
    fetchBooks();
  }, [state]);
}
