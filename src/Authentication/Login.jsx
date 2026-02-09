import React, { useContext, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { useLocation, useNavigate, NavLink } from "react-router-dom";
import { FaGoogle, FaFacebook, FaTwitter } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
  const {
    userLogin,
    resetPassword,
    googleLogin,
    facebookLogin,
    twitterLogin,
    logout,
  } = useContext(AuthContext);

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSocialLogin = (loginMethod) => {
    loginMethod()
      .then(() => {
        toast.success("Login Successful 🎉");
        navigate(from, { replace: true });
      })
      .catch((err) => toast.error(err.message));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please Give your Email & Password ");
      return;
    }

    userLogin(email, password)
      .then((res) => {
        if (!res.user.emailVerified) {
          toast.error("Please verify your Email 📧");
          logout();
          return;
        }

        toast.success("Login Successful 🎉");
        navigate(from, { replace: true });
      })
      .catch((err) => toast.error(err.message));
  };

  const handleReset = () => {
    if (!email) {
      toast.error("Please verify your Email 📧");
      return;
    }

    resetPassword(email)
      .then(() => toast.success("Check your email.  📩"))
      .catch((err) => toast.error(err.message));
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded w-80">
        <h1 className="text-3xl text-center mb-5 font-mono text-black font-bold">Please Login</h1>

        <button onClick={() => handleSocialLogin(googleLogin)} className="btn w-full mb-3">
          <FaGoogle /> Continue with Google
        </button>

        <button onClick={() => handleSocialLogin(facebookLogin)} className="btn w-full mb-3">
          <FaFacebook /> Continue with Facebook
        </button>

        <button onClick={() => handleSocialLogin(twitterLogin)} className="btn w-full">
          <FaTwitter /> Continue with Twitter
        </button>

        <div className="flex items-center my-5">
          <hr className="flex-1" />
          <span className="px-2 text-sm text-gray-500">OR</span>
          <hr className="flex-1" />
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            className="input w-full"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="input w-full mt-3"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <p onClick={handleReset} className="text-sm text-blue-500 cursor-pointer mt-2 font-mono ">
            Forgot Password?
          </p>

          <button className="btn bg-blue-900 text-white w-full mt-4">
            Login
          </button>
        </form>

        <p className="text-center text-sm mt-4">
          New user?
          <NavLink to="/register" className= "text-blue-500 font-mono ml-1 font-bold">
            Signup
          </NavLink>
        </p>
      </div>

      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
};

export default Login;
