
import React from 'react';
import { NavLink, useLocation } from "react-router-dom";

const NotFound = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-dark-5 text-white flex flex-col items-center justify-center px-6 text-center">
      <h1 className="text-8xl font-bold text-n-1">
        404
      </h1>

      <h2 className="text-2xl font-semibold mt-4">
        Page Not Found
      </h2>

      <p className="text-gray-400 mt-3 max-w-md">
        Sorry, the page you're looking for doesn't exist
        or may have been moved.
      </p>

      <p className="text-gray-500 text-sm mt-3 break-all">
        Requested path: {location.pathname}
      </p>

      <NavLink
        to="/home"
        className="mt-8 rounded-lg bg-n-1 text-black px-6 py-3 font-semibold hover:opacity-80 transition"
      >
        Back to Home
      </NavLink>
    </div>
  );
};

export default NotFound;
