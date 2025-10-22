import React from "react";
import type { Book } from "../model";

export default function BookCard({ book }: { book: Book }) {
  return (
    // <div className="bg-white rounded-xl shadow-md p-3 flex flex-col">
    <div className=" flex flex-col p-0">
      <img
        src={book.cover}
        alt={book.title}
        className="w-full h-64 object-cover rounded-md"
      />
      <div className="flex flex-col items-start justify-center">
        <h3 className="mt-3 text-lg font-semibold text-gray-900">
          {book.title}
        </h3>
        <p className="text-sm text-gray-500">{book.author}</p>
        <p className="text-sm text-gray-500">
          {"⭐".repeat(Math.round(book.rating))}{" "}
          {book.reviews ? `(${book.reviews})` : ""}
        </p>
        <p className="text-md font-medium text-gray-800 mt-1">
          ${book.price.toFixed(2)}
        </p>
      </div>
    </div>
  );
}
