import React, { useState } from "react";
import MyContainer from "../components/MyContainer";
import { Link, useLoaderData } from "react-router";
import App from "./App";
import NewsLetter from "./NewsLetter";
import HeroSlide from "./HeroSlide";
import UseTitle from "../hook/UseTitle";
import Animotion from "../Motion/Animotion";

const Home = () => {
  const data = useLoaderData();
  UseTitle("Home || Gamehub");

  const [sortOrder, setSortOrder] = useState("");

  const sortedData =
    sortOrder === "asc"
      ? [...data].sort((a, b) => a.ratings - b.ratings)
      : sortOrder === "desc"
      ? [...data].sort((a, b) => b.ratings - a.ratings)
      : data;

  const showGames = sortedData.slice(0, 8);

  return (
    <Animotion>
      <MyContainer>
        {/* slider */}
        <div>
          <HeroSlide />
        </div>

        <div className="text-center space-y-3 mt-20">
          <h1 className="text-2xl md:text-5xl font-bold">
            Popular <span className="text-[#1db0b0]">Games</span> Section
          </h1>
          <p className="text-[#ffffff] px-5">
            Discover the top gaming and tech companies we team up with at
            GameHub.
          </p>
        </div>

        {/* DropDown Menu */}
        <div className="flex justify-end items-center max-w-7xl mx-auto p-5 text-yellow-400">
          <label className="mr-2 font-semibold">Sort by Rating:</label>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="border px-3 py-1 rounded"
          >
            <option className="text-purple-500 font-bold" value="">
              Sort By Rating
            </option>
            <option className="text-purple-500 font-bold" value="asc">
              Low to High
            </option>
            <option className="text-purple-500 font-bold" value="desc">
              High to Low
            </option>
          </select>
        </div>

        {/* card */}
       <Animotion> <MyContainer className="max-w-7xl px-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mx-auto">
          {showGames.map((singleApp) => (
            <App key={singleApp.id} singleApp={singleApp} />
          ))}
        </MyContainer></Animotion>

        <Link
          to={"/games"}
          className="btn btn-secondary my-5  flex justify-center items-center mx-auto w-6/12 lg:w-2/12 md:w-3/12"
        >
          Show All Games
        </Link>

        {/* NewsLetter Section */}
        <MyContainer>
          <Animotion>
            <NewsLetter />
          </Animotion>
        </MyContainer>
      </MyContainer>
    </Animotion>
  );
};

export default Home;
