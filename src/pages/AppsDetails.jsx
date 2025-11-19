import React from "react";
import MyContainer from "../components/MyContainer";
import { Link, useLoaderData, useParams } from "react-router";
import { BsStarFill } from "react-icons/bs";
import { RiStarHalfFill } from "react-icons/ri";
import ErrorApps from "./ErrorApps";
import UseTitle from "../hook/UseTitle";
import Animotion from "../Motion/Animotion";

const AppsDetails = () => {
  const data = useLoaderData();
  const { id } = useParams();
  UseTitle("Game-Details || Gamehub");

  const app = data.find((ap) => ap.id.toString() === id);

  if (!app) {
    return <ErrorApps />;
  }

  return (
    <Animotion>
      <MyContainer>
        <div className="max-w-7xl  w-11/12 md:w-full mx-auto hover:shadow-xl shadow-pink-900/40 bg-white/20 border border-gray-600 rounded-xl my-8">
          <div className="flex flex-col md:flex-row justify-center items-center gap-6 p-5 md:p-10">
            {/* Image Section */}
            <div className="flex justify-center w-full md:w-auto hover:shadow-xl shadow-blue-900/40 rounded-3xl">
              <img
                className="w-full sm:w-72 md:w-80 rounded-t-[25px] rounded-b-[25px] object-cover"
                src={app.coverPhoto}
                alt={app.title}
              />
            </div>

            {/* Details Section */}
            <div className="space-y-3 text-center md:text-left w-full md:w-2/3">
              <h2 className="font-bold text-2xl">{app.title}</h2>

              <div className="flex justify-center md:justify-start items-center gap-2">
                <span className="font-bold text-sm">Rating: {app.ratings}</span>
                <span className="flex">
                  <BsStarFill className="w-3 h-3 mt-1 ml-1 text-yellow-400" />
                  <BsStarFill className="w-3 h-3 mt-1 ml-1 text-yellow-400" />
                  <BsStarFill className="w-3 h-3 mt-1 ml-1 text-yellow-400" />
                  <BsStarFill className="w-3 h-3 mt-1 ml-1 text-yellow-400" />
                  <RiStarHalfFill className="w-3 h-3 mt-1 ml-1 text-yellow-400" />
                </span>
              </div>

              <p className="font-semibold">
                Category:
                <span className="underline text-yellow-300">
                  {" "}
                  {app.category}
                </span>
              </p>

              <p className="font-semibold">
                Description:
                <span className="underline text-yellow-300">
                  {" "}
                  {app.description}
                </span>
              </p>

              <p className="font-semibold">
                Developer:
                <span className="underline text-yellow-300">
                  {" "}
                  {app.developer}
                </span>
              </p>

              <Link
                to={app.downloadLink}
                className="btn btn-secondary w-full sm:w-1/2 md:w-2/12 mx-auto md:mx-0"
                target="_blank"
              >
                Install Now
              </Link>
            </div>
          </div>
        </div>
      </MyContainer>
    </Animotion>
  );
};

export default AppsDetails;
