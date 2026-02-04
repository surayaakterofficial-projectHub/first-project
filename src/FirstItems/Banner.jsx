import React from 'react';
import bannerImg from '../assets/Screenshot 2026-01-27 122735.png'; // path ঠিক করো


const Banner = () => {
  return (
    <div
      className="mt-3 mx-auto w-9/12 h-96 bg-cover bg-center shadow-amber-300 "
      style={{ backgroundImage: `url(${bannerImg})` }}
    >
      <h1 className="text-gray-50 text-2xl text-center font-mono pt-32 ">Welcome to Our Book site, Discover amazing books and start your reading journey today!</h1>
    </div>
  );
};

export default Banner;
