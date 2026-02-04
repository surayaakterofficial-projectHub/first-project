import { Outlet } from "react-router-dom";
import Footer from "../FirstItems/Footer";

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Outlet />
      <Footer />
    </div>
  );
};

export default AuthLayout;
