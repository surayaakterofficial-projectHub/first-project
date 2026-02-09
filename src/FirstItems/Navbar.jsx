

import React, { useContext } from "react";
import { FaUserSecret } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../Provider/Authprovider";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const normalLinkClass = ({ isActive }) =>
    isActive
      ? "<text-gray-95></text-gray-95>0   font-semibold px-4 py-2 border-b-2 pb-[10px]"
      : "text-gray-900 hover:text-blue-950 px-4 py-2 transition";

  const loginLinkClass = ({ isActive }) =>
    isActive
      ? "flex items-center gap-2 text-blue-800 font-bold border-b-2 border-black pb-1"
      : "hover:text-blue-950 flex items-center gap-2 text-blue-950";

  const handleLogout = () => {
    logout()
      .then(() => {
        navigate("login"); // logout হলে login page এ যাবে
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="p-4">
      <div className="flex items-center w-11/12 mx-auto">

        <NavLink to="/" className={normalLinkClass}>Home</NavLink>
        <NavLink to="/books" className={normalLinkClass}>Books</NavLink>
        <NavLink to="/dashboard" className={normalLinkClass}>Dashboard</NavLink>
        <NavLink to="/purchased" className={normalLinkClass}>Purchased</NavLink>

        {user?.email ? (
          <button onClick={handleLogout} className="ml-auto btn">
            Logout
          </button>
        ) : (
          <div className="ml-auto btn">
            <NavLink to="login" className={loginLinkClass}>
              <FaUserSecret size={18} />
              <span>Login</span>
            </NavLink>
          </div>
        )}

      </div>
    </div>
  );
};

export default Navbar;
