import React from "react";
import { BsStarFill } from "react-icons/bs";
import { RiStarHalfFill } from "react-icons/ri";
import { Link } from "react-router";
import UseTitle from "../hook/UseTitle";
import Animotion from "../Motion/Animotion";

const App = ({ singleApp }) => {
  const { id, title, coverPhoto, ratings } = singleApp;
  UseTitle("Game || Gamehub");

  return (
    <Link
      to={`/game-details/${id}`}
      className="bg-white text-pink-500 w-full mx-auto hover:shadow-xl shadow-blue-900/40 rounded cursor-pointer transform transition-transform duration-500 hover:scale-103"
    >
      <div>
        <img
          className="px-10 pt-5 w-50 rounded-full flex justify-center items-center mx-auto"
          src={coverPhoto}
          alt={title}
        />
        <h2 className=" font-bold text-2xl text-center">{title}</h2>

        <div className="flex justify-center mx-auto">
          <span className="font-bold text-sm text-center pb-5">
            Rating: {ratings}
            {/* {retingImg} */}
          </span>
          <span className="flex">
            <BsStarFill className="w-3 h-3 mt-1 ml-1 text-purple-900" />
            <BsStarFill className="w-3 h-3 mt-1 ml-1 text-purple-900" />
            <BsStarFill className="w-3 h-3 mt-1 ml-1 text-purple-900" />
            <BsStarFill className="w-3 h-3 mt-1 ml-1 text-purple-900" />
            <RiStarHalfFill className="w-3 h-3 mt-1 ml-1 text-purple-900" />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default App;
