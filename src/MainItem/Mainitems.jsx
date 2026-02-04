import React from 'react';
import HomeCard from '../FirstItems/HomeCard';
import BookDetails from '../FirstItems/BookDetails';
import BBoks from '../Books/BBoks';
import Navbar from '../FirstItems/Navbar';
import Banner from '../FirstItems/Banner';
import Footer from '../FirstItems/Footer';
import { Outlet } from 'react-router-dom';

const Mainitems = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Main content grows */}
      <div className={`flex-grow`}>
        <Banner />
        <Navbar />
        <HomeCard />
        {/* যদি পরবর্তীতে BBoks বা BookDetails include করতে চাও, এখানে রাখো */}
      </div>
<Outlet></Outlet>
      {/* Footer always bottom */}
      <Footer />
    </div>
  );
};

export default Mainitems;
