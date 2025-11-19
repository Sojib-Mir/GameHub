import React from "react";
import MyContainer from "../components/MyContainer";
import { Link } from "react-router";
import UseTitle from "../hook/UseTitle";
import Animotion from "../Motion/Animotion";

const ErrorApps = () => {
  UseTitle("No-Apps-Found || Gamehub");

  return (
   <Animotion>
     <MyContainer>
      <div className="flex flex-col items-center justify-center h-[70vh] text-center">
        <h1 className="text-3xl md:text-5xl font-bold text-red-500 mb-4">
          ❌ App Not Found
        </h1>
        <p className="text-gray-500 text-sm md:text-base mb-6">
          Sorry, the app you’re looking for doesn’t exist or has been removed.
        </p>
        <Link
          to="/games"
          className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-2 rounded font-semibold transition-all duration-200"
        >
          🔙 Go Back
        </Link>
      </div>
    </MyContainer>
   </Animotion>
  );
};

export default ErrorApps;
