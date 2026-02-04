
import React, { useContext } from "react";
import { Navigate} from "react-router-dom";

import Loadding from './Loadding';

import { AuthContext } from "../Provider/Authprovider";

const PrivetRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);


  if (loading) {
  return <Loadding></Loadding>
}


if (user&&user?.email) {
  return children;
}
return <Navigate to="/login" /* state={{ from: location }} replace  *//>;


};

export default PrivetRoute;
