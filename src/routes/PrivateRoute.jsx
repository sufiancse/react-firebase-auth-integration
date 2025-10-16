import React, { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { Navigate, useLocation } from "react-router";

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  const location = useLocation()
  console.log(location);

  if (loading) {
    return (
      <h1>
        L
        <span className="text-2xl animate-bounce font-bold text-blue-500">
          O
        </span>
        ADING
      </h1>
    );
  }

  if (user) {
    return children;
  }
  return <Navigate state={location?.pathname} to={"/login"}></Navigate>;
};

export default PrivateRoute;
