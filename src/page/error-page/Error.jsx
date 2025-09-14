import React from "react";
import { Link } from "react-router-dom";

const Error = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6 font-suwannaphum">
      <div className="text-center">
        {/* Error Code */}
        <h1 className="text-9xl font-extrabold text-blue-600 mb-4 animate-pulse">
          404
        </h1>

        {/* Message */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
          Oops! Page not found
        </h2>
        <p className="text-gray-600 mb-6">
          The page you are looking for does not exist or has been moved.
        </p>

        {/* Back Home Button */}
        <Link
          to="/"
          className="inline-block bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-blue-700 transition-colors"
        >
          Go Back Home
        </Link>
      </div>

      {/* Optional Illustration */}
      <div className="mt-12">
        <img
          src="https://cdn.dribbble.com/users/285475/screenshots/2083086/dribbble_1.gif"
          alt="Error Illustration"
          className="w-80 md:w-96 mx-auto"
        />
      </div>
    </div>
  );
};

export default Error;
