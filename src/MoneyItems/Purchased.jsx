import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { getPurchased } from "../Utilitis/Index";
import Footer from "../FirstItems/Footer";
import { Toaster } from "react-hot-toast";
import { RiDeleteBin2Fill } from "react-icons/ri";

const Purchased = () => {
  const [purchasedBooks, setPurchasedBooks] = useState([]);

  // Load purchased books from localStorage
  const loadPurchased = () => {
    setPurchasedBooks(getPurchased());
  };

  useEffect(() => {
    loadPurchased();
  }, []);

  // Delete handler
  const handleDelete = (id) => {
    let allPurchased = getPurchased().filter((b) => b.id !== id);
    localStorage.setItem("purchased", JSON.stringify(allPurchased));
    setPurchasedBooks(allPurchased);
  };

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Back to Home */}
      <div className="w-11/12 mx-auto mt-12">
        <NavLink
          to="/"
          className="text-blue-500 font-semibold flex items-center gap-1 hover:gap-2 transition-all"
        >
          ← Back to Home
        </NavLink>
      </div>
 <h1 className="flex justify-center items-center mt-7 font-mono font-bold text-2xl">Here your purchased Book list</h1>
      {/* Main Content */}
      <main className="flex-grow flex justify-center items-start mt-6">
        {purchasedBooks.length === 0 ? (
          <p className="text-center text-gray-500 mt-10 col-span-full">
            You have not purchased any books yet.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-10/12 min-h-[200px]">
            {purchasedBooks.map((book) => (
              <div
                key={book.id}
                className="relative rounded shadow-gray-900 p-2 flex flex-col hover:shadow-xl transition-shadow bg-blue-950"
              >
                {/* Book Image */}
                <img
                  src={book.image || "https://via.placeholder.com/150"}
                  alt={book.name}
                  className="w-full h-32 sm:h-36 md:h-40 lg:h-48 object-cover rounded mb-2"
                />

                {/* Delete Icon */}
                <RiDeleteBin2Fill
                  className="absolute top-1 right-1 text-green-300 cursor-pointer hover:text-red-800 font-bold"
                  size={20}
                  onClick={() => handleDelete(book.id)}
                  title="Delete Book"
                />

                {/* Book Info */}
                <h2 className="font-mono text-sm sm:text-md md:text-lg mb-1 text-center text-pink-700">
                  {book.name}
                </h2>
                <p className="text-gray-300 text-xs sm:text-sm md:text-sm mb-1 text-center">
                  Author: {book.writer?.name}
                </p>
                <p className="text-green-500 text-center">
                  ${book.price.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Toaster */}
      <Toaster position="top-right" />
    </div>
  );
};

export default Purchased;
