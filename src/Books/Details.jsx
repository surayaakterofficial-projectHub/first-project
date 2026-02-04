import React from 'react';
import { useLoaderData } from 'react-router-dom';

const Details = () => {

  const details=useLoaderData() 


if(!details){
  return <div className="text-center mt-10">No books here</div>
}

  return (
    <div>
       <div className="max-w-3xl mx-auto p-6 ">
      <img
        src={details.image || "https://via.placeholder.com/400"}
        alt={details.name}
        className="max-w-3/5   h-[400px] object-cover  h-64 md:h-80  rounded mb-4"
      />
      <h1 className="text-3xl font-bold mb-2">{details.name}</h1>
      <p className="text-gray-600 mb-1">Author: {details.writer?.name}</p>
      <p className="text-gray-500 mb-3">Published: {details.publishedYear}</p>
      <p className="text-gray-700 mb-4">{details.details}</p>
      <p className="text-2xl font-semibold mb-6">Price: ${details.price}</p>
      <div className="flex gap-5 "><button className="btn btn-accent">Buy Now</button>
      <button className="btn btn-accent">Add to Favourite</button></div>
    </div>
    </div>
  );
};

export default Details;