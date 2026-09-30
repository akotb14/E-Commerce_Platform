import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom';

const Error = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // Access the state passed from the previous route
    const { message, } = location.state || {};
  return  (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg p-8 md:p-12 max-w-lg text-center">
        <h1 className="text-4xl font-bold text-red-500 mb-4">Oops!</h1>


        {/* Display Error Message */}
        {message ? (
          <p className="text-gray-600 mt-2">{message}</p>
        ) : (
          <p className="text-gray-600 mt-2">Something went wrong, please try again.</p>
        )}

        {/* Button to Go Back */}
        <button
          onClick={() => navigate('/')}  // Goes back to the previous page
          className="mt-6 px-4 py-2 bg-blue-500 text-white font-semibold rounded hover:bg-blue-600 transition"
        >
          Go Back
        </button>
      </div>
    </div>
  );
}

export default Error