import BookCard from "../components/BookCard";
import FiltersPanel from "../components/FiltersPanel";
import HeaderControls from "../components/HeaderControls";
import { mockBooks } from "../mockData";

export default function Books() {
  const headerField = "sm:w-10/11 mx-auto w-full";
  return (
    <div className="p-8 space-y-6">
      <h1
        className={`text-2xl not-prose font-bold text-gray-900 flex ${headerField}`}
      >
        {mockBooks.length}
      </h1>

      <HeaderControls classname={headerField} />

      <div className="flex flex-col lg:flex-row gap-1 mt-6">
        <div className="lg:w-1/4 w-full">
          <FiltersPanel />
        </div>

        <div className="lg:w-3/4 w-full grid gap-5 sm:grid-cols-2 lg:grid-cols-3 p-4 pl-1">
          {mockBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </div>
    </div>
  );
}
