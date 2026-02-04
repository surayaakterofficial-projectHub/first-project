import React, { useState, useEffect } from "react";
import { useLoaderData } from "react-router-dom";
import { AddCarttt, addPurchased, getPurchased } from "../Utilitis/Index";
import { Toaster, toast } from "react-hot-toast";

const BookDetails = () => {
  const [money, setMoney] = useState(500);
  const [purchased, setPurchased] = useState(false);

  const book = useLoaderData();

  useEffect(() => {
    const purchasedBooks = getPurchased();
    if (purchasedBooks.find((b) => b.id === book.id)) {
      setPurchased(true); // already purchased
    }
  }, [book]);

  const handleCart = (cart) => {
    AddCarttt(cart);
  };

  const handleBuy = () => {
    if (purchased) {
      toast.error("You have already purchased this book!");
      return;
    }

    if (money >= book.price) {
      setMoney(money - book.price);
      addPurchased(book); // save in localStorage
      setPurchased(true);
    } else {
      toast.error("Insufficient balance!");
    }
  };

  if (!book) {
    return <div className="text-center mt-10">Book not found...</div>;
  }

  return (
    <>
      <div className="flex justify-center mt-6">
        <button className="btn flex justify-center gap-2 px-6 bg-gray-300">
          Balance: ${money.toFixed(2)}
        </button>
      </div>

      <div className="max-w-3xl mx-auto p-6">
        <img
          src={book.image || "https://via.placeholder.com/400"}
          alt={book.name}
          className="w-full h-64 md:h-80 object-cover rounded mb-4"
        />

        <h1 className="text-3xl font-bold mb-2">{book.name}</h1>
        <p className="text-gray-600 mb-1">Author: {book.writer?.name}</p>
        <p className="text-gray-500 mb-3">Published: {book.publishedYear}</p>
        <p className="text-gray-700 mb-4">{book.details}</p>
        <p className="text-2xl font-semibold mb-6">Price: ${book.price}</p>

        <div className="flex gap-5">
          <button
            className={`btn btn-accent ${purchased ? "opacity-50 cursor-not-allowed" : ""}`}
            onClick={handleBuy}
          >
            {purchased ? "Already Purchased" : "Buy Now"}
          </button>

          <button
            onClick={() => handleCart(book)}
            className="btn btn-accent"
          >
            Add to Favourite
          </button>
        </div>
      </div>

      <Toaster position="top-right" />
    </>
  );
};

export default BookDetails;
