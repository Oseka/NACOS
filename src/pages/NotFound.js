import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h2 className="text-3xl font-bold mb-4">404 - Page Not Found</h2>
      <Link to="/" className="text-green-600 font-semibold">Go back home</Link>
    </div>
  );
};

export default NotFound;
