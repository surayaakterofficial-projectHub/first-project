

import React from "react";
import { useLoaderData, useNavigate } from "react-router-dom";

const HomeCard = () => {
  const books = useLoaderData() || [];
  const navigate = useNavigate();

  if (!books || books.length === 0) {
    return <div className="text-center mt-10">No books found...</div>;
  }

  return (
    <div className="flex justify-center">
      <div className="p-2 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-4 w-10/12">
        {books.map((book) => (
          <div
            key={book.id}
            className="  border rounded-lg shadow-xl 
      cursor-pointer overflow-hidden
 flex flex-col  font-serif
   bg-amber-200
      shadow-gray-900 transition-shadow duration-300 p-4
              h-auto
            "
            onClick={() => navigate(`/book/${book.id}`)}
          >
            <img
              src={book.image || "https://via.placeholder.com/150"}
              alt={book.name}
              className="w-full h-40 object-cover mb-3 rounded"
            />

            <h2 className="font-Oswald text-lg mb-1 text-center">Book : {book.name}</h2>
            <p className="mb-1 text-center text-blue-800 font-mono">By: {book.writer.name}</p>
            <p className="mt-auto font-mono text-center text-green-500">${book.price.toFixed(2)}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeCard;
