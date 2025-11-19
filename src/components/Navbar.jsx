import React, { useContext } from "react";
import { Link, NavLink } from "react-router";
import MyContainer from "./MyContainer";
import { AuthContext } from "../Context/AuthContext";
import UseTitle from "../hook/UseTitle";
import { SkewLoader } from "react-spinners";

const Navbar = () => {
  UseTitle("Home || Gamehub");

  const { user, loading } = useContext(AuthContext);

  const links = (
    <>
      <li className="mt-2.5">
        <NavLink
          className={
            "ml-2 font-semibold border border-pink-600 rounded-full px-5 py-2 hover:bg-blue-500 hover:text-white"
          }
          to={"/"}
        >
          Home
        </NavLink>
      </li>
      <li className="mt-2.5">
        <NavLink
          className={
            "ml-2 font-semibold border border-pink-600 rounded-full px-5 py-2 hover:bg-blue-500 hover:text-white"
          }
          to={"/games"}
        >
          Games
        </NavLink>
      </li>
      <li className="mt-2.5">
        <NavLink
          className={
            "ml-2 font-semibold border border-pink-600 rounded-full px-5 py-2 hover:bg-blue-500 hover:text-white"
          }
          to={"/about"}
        >
          About
        </NavLink>
      </li>

      {/* contact */}
      <li className="mt-2.5">
        <NavLink
          className={
            "ml-2 font-semibold border border-pink-600 rounded-full px-5 py-2 hover:bg-blue-500 hover:text-white"
          }
          to={"/contact"}
        >
          Contact
        </NavLink>
      </li>

      {/* Leaderboard */}
      <li className="mt-2.5">
        {user && (
          <NavLink
            className={
              "ml-2 font-semibold border border-pink-600 rounded-full px-5 py-2 hover:bg-blue-500 hover:text-white"
            }
            to={"/leader-board"}
          >
            Leaderboard
          </NavLink>
        )}
      </li>

      {/* Login */}
      <li className="mt-2.5">
        {loading ? (
          <SkewLoader></SkewLoader>
        ) : user ? (
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `relative w-10 h-10 md:w-15 md:h-15 cursor-pointer rounded-full overflow-hidden bottom-1.5 ${
                isActive
                  ? "border-blue-500"
                  : "border-pink-600 hover:border-blue-400"
              }`
            }
          >
            <img
              src={
                user.photoURL ||
                "https://img.icons8.com/external-vitaliy-gorbachev-flat-vitaly-gorbachev/58/external-man-social-media-vitaliy-gorbachev-flat-vitaly-gorbachev-1.png"
              }
              alt="User"
              className="w-full h-full object-cover rounded-full"
            />
          </NavLink>
        ) : (
          // <NavLink
          //   to="/login"
          //   className={({ isActive }) =>
          //     `font-bold border border-pink-600 rounded-full px-6 py-2 text-white transition-all duration-300 ${
          //       isActive
          //         ? "bg-purple-900 text-white border border-[#2B7FFF]"
          //         : "hover:bg-blue-500 text-black"
          //     }`
          //   }
          // >
          //   Login
          // </NavLink>
          <NavLink
            to="/login"
            className={({ isActive }) =>
              `font-bold border border-pink-600 rounded-full px-6 py-2 transition-all duration-300 ${
                isActive
                  ? "bg-purple-900 text-white border border-[#2B7FFF]"
                  : "hover:bg-blue-500 font-semibold"
              }`
            }
          >
            Login
          </NavLink>
        )}
      </li>
    </>
  );

  return (
    <MyContainer className="navbar border border-white/2 rounded">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu z-50 menu-sm dropdown-content bg-base-100 rounded mt-3 w-30 space-y-2 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <div>
          <Link to={"/"} className="text-xl font-bold ml-2">
            GAME<span className="text-[#1db0b0]">HUB</span>
          </Link>
        </div>
      </div>
      <div className="navbar-end hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>
    </MyContainer>
  );
};

export default Navbar;
