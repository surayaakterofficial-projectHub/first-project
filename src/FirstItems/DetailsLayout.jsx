
/* import Navbar from "../FirstItems/Navbar"; */

import { IoChevronBackOutline } from "react-icons/io5";
import Footer from "../FirstItems/Footer";
import { NavLink, Outlet } from "react-router-dom";

const DetailsLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      {/* <Navbar /> */}
      <NavLink to='/' className=  ' w-11/12 mx-auto mt-16 text-blue-500 font-semibold flex items-center gap-1 hover:gap-2 transition-all '><IoChevronBackOutline className="text-2xl stroke-[2.5]" /> Back 
      </NavLink>

      {/* Main content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default DetailsLayout;
