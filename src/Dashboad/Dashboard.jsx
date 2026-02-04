

import React, { useEffect, useState } from 'react';
import Footer from '../FirstItems/Footer';
import { NavLink } from 'react-router-dom';
import { IoChevronBackOutline } from 'react-icons/io5';
import { AiFillDelete } from 'react-icons/ai';
import { getAllcard, RemoveCart } from '../Utilitis/Index';

const Dashboard = () => {
  const [showCart, setShowCart] = useState([]);

  // Load favourite books from localStorage
  const loadCart = () => {
    const allCards = getAllcard();
    setShowCart(allCards);
  };

  useEffect(() => {
    loadCart();
  }, []);

  // Delete handler
  const handleDelete = (id) => {
    RemoveCart(id);
    loadCart(); // Update UI after deletion
  };

  return (
    <div className="min-h-screen flex flex-col bg-blue-200">
      
      {/* Main Content */}
      <main className="flex-grow">
        <h1 className="text-3xl font-mono text-center mt-12">
          Here your Dashboard Content
        </h1>

        <NavLink
          to="/"
          className="w-11/12 mx-auto mt-6 text-blue-500 font-semibold flex items-center gap-1 hover:gap-2 transition-all"
        >
          <IoChevronBackOutline className="text-2xl stroke-[2.5]" /> Back
        </NavLink>

        {/* Grid of favourite books */}
        <div className="w-11/12 mx-auto mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          
          {showCart.length === 0 ? (
            <p className="text-center text-gray-500 col-span-full">
              No favourite books added yet.
            </p>
          ) : (
            showCart.map((book) => (
              <div
                key={book.id || book.name}
                className="relative border rounded shadow hover:shadow-md transition bg-blue-900 h-60 w-3/5 "
              >
                {/* Image */}
                <img
                  src={book.image || 'https://via.placeholder.com/150'}
                  alt={book.name}
                  className="w-full h-32 object-cover rounded-t"
                />

                {/* Delete icon overlay */}
                <AiFillDelete
                  className="absolute top-2 right-2 text-amber-700 hover:text-red-700 font-bold cursor-pointer shadow-lg bg-white rounded-full p-1"
                  size={28}
                  onClick={() => handleDelete(book.id)}
                  title="Delete Book"
                />

                {/* Book info */}
                <div className="p-4">
                  <h2 className="text-lg font-semibold text-amber-50">
                    {book.name}
                  </h2>
                  <p className="text-gray-200">Writer : {book.writer?.name}</p>
                  <p className="text-pink-500">${book.price}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Dashboard;
