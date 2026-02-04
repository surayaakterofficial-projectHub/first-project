
import React, { useContext } from "react";
import { AuthContext } from "../Provider/Authprovider";
import { NavLink, useNavigate } from "react-router-dom";
import Footer from "../FirstItems/Footer";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Signup = () => {
  const { createNewUser, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const email = form.get("email");
    const pass = form.get("pass");
    const passh = form.get("passh");

    if (pass !== passh) {
      return toast.error("Password does not match ❌");
    }

    createNewUser(email, pass)
      .then(() => {
        toast.success(
          "A verification email has been sent . Please verify your email first📧"
        );

        // 🔐 verify না করা পর্যন্ত login না রাখার জন্য
        logout();

        // 👉 Login page এ পাঠাবে
        navigate("/login", { replace: true });
      })
      .catch((err) => toast.error(err.message));
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Main Content */}
      <div className="flex-grow flex justify-center items-center">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow hover:bg-blue-300 p-8 rounded w-80"
        >
          <h2 className="text-2xl text-center mb-4">Signup</h2>

          <input
            name="email"
            type="email"
            placeholder="Email"
            className="input w-full"
            required
          />

          <input
            name="pass"
            type="password"
            placeholder="Password"
            className="input w-full mt-3"
            required
          />

          <input
            name="passh"
            type="password"
            placeholder="Confirm Password"
            className="input w-full mt-3"
            required
          />

          <button className="btn bg-green-900 text-white w-full mt-4">
            Signup
          </button>

          <p className="text-center text-sm mt-3">
            Already have account?
            <NavLink to="/login" className="text-blue-500 ml-1 font-bold">
              Login
            </NavLink>
          </p>
        </form>
      </div>

      <Footer />

      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
};

export default Signup;
