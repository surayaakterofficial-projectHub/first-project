
import React, { useState, useEffect } from 'react';
import {  NavLink, useLoaderData, useNavigate } from 'react-router-dom';
import { IoChevronBackOutline } from "react-icons/io5";

const BBoks = () => {

  const navi=useNavigate()
  const ooks = useLoaderData() || [];
  const [sortedBooks, setSortedBooks] = useState([]);

  // Initialize state when loader data arrives
  useEffect(() => {
    setSortedBooks(ooks);
  }, [ooks]);

  // Sorting function
  const handleSort = (type) => {
    if (type === 'rating') {
      const sorted = [...ooks].sort((a, b) => b.rating - a.rating);
      setSortedBooks(sorted);
    } else if (type === 'price') {
      const sorted = [...ooks].sort((a, b) => b.price - a.price);
      setSortedBooks(sorted);
    }
  };

  return (
    <>
     
        <NavLink to='/' className=  ' w-11/12 mx-auto mt-6  text-blue-500 font-semibold flex items-center gap-1 hover:gap-2 transition-all '><IoChevronBackOutline className="text-2xl stroke-[2.5]" /> Back 
      </NavLink>

      {/* Sort Buttons */}
      <div className="flex justify-end gap-4 mx-auto w-10/12 rounded-3xl py-4">


        <button 
          onClick={() => handleSort('rating')} 
          className="btn bg-pink-900 hover:bg-pink-200 transition-colors text-pink-50"
        >
          Sort by Rating
        </button>
        <button 
          onClick={() => handleSort('price')} 
          className="btn bg-pink-200 hover:bg-amber-500 transition-colors"
        >
          Sort by Price
        </button>
      </div>

      {/* Books Grid */}
      <div className="p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mx-auto w-9/12 ">
          {sortedBooks.map((book) => (
            <div
              key={book.id}    onClick={() => navi(`/book/${book.id}`)}
              className="border rounded-lg shadow-xl transition-shadow duration-300 p-4 flex flex-col cursor-pointer bg-blue-950 
              shadow-blue-950"
            > 

   <img
                src={book.image || "https://via.placeholder.com/150"}
                alt={book.name}
                className="
                w-full h-48 object-cover mb-4 rounded "
              />

              <h2 className="font-mono text-lg mb-1 text-pink-700">{book.name}</h2>
              <p className="text-gray-200 mb-2 font-mono">
                By: {book.writer?.name || "Unknown"}
              </p>
              <p className="mb-2 text-gray-300 font-mono">Rating: {book.rating ?? 'N/A'}</p>
              <p className="mt-auto font-semibold text-pink-600">
                ${book.price?.toFixed(2) ?? '0.00'}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default BBoks;
