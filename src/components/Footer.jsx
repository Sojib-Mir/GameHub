// import React from "react";
// import MyContainer from "./MyContainer";
// import { Link } from "react-router";
// import UseTitle from "../hook/UseTitle";

// const Footer = () => {
//   return (
//     <MyContainer>
//       <footer className="footer sm:footer-horizontal bg-[#1A1F2C] text-white/70 p-10 border-t-2 border-amber-300">
//         <nav>
//           <Link to={"/"} className="text-xl font-bold ml-2">
//             GAME<span className="text-[#1db0b0]">HUB</span>
//             <p className="hover:text-pink-500 font-semibold text-sm mt-2">
//               GameHub is your ultimate gaming destination <br />
//               discover top-rated games, explore new adventures, <br /> and
//               connect with the global gaming community in style.
//             </p>
//           </Link>
//         </nav>

//         <nav>
//           <h6 className="text-xl font-bold text-white/70 mb-2">Developer</h6>
//           <a className="hover:text-pink-500 font-semibold cursor-pointer">
//             Game Developers Portal
//           </a>
//           <a className="hover:text-pink-500 font-semibold cursor-pointer">
//             API Documentation
//           </a>
//           <a className="hover:text-pink-500 font-semibold cursor-pointer">
//             Submit Your Game
//           </a>
//           <a className="hover:text-pink-500 font-semibold cursor-pointer">
//             Partner with Us
//           </a>
//         </nav>

//         <nav>
//           <h6 className="text-xl font-bold text-white/70 mb-2">Quick Links</h6>
//           <Link to={"/"} className="hover:text-pink-500 font-semibold">
//             Home
//           </Link>
//           <Link to={"/games"} className="hover:text-pink-500 font-semibold">
//             Games
//           </Link>
//           <Link to={"/about"} className="hover:text-pink-500 font-semibold">
//             About
//           </Link>
//           <Link to={"/contact"} className="hover:text-pink-500 font-semibold">
//             Contact
//           </Link>
//         </nav>

//         <nav>
//           <h6 className="text-xl font-bold text-white/70 mb-2">Support</h6>
//           <p className="hover:text-pink-500 font-semibold cursor-pointer">
//             Customer Support
//           </p>
//           <Link
//             to={"/contact"}
//             className="hover:text-pink-500 font-semibold cursor-pointer"
//           >
//             Email: support@gamehub.com
//           </Link>
//           <Link
//             to={"/contact"}
//             className="hover:text-pink-500 font-semibold cursor-pointer"
//           >
//             Phone: +8801888-456789
//           </Link>
//         </nav>

//         <nav>
//           <h6 className="text-xl font-bold text-white/70 mb-2">Legal</h6>
//           <a className="hover:text-pink-500 font-semibold cursor-pointer">
//             Terms & Condition
//           </a>
//           <a className="hover:text-pink-500 font-semibold cursor-pointer">
//             Privacy policy
//           </a>
//           <a className="hover:text-pink-500 font-semibold cursor-pointer">
//             Cookie policy
//           </a>
//           <a className="hover:text-pink-500 font-semibold cursor-pointer">
//             Refund Policy
//           </a>
//         </nav>
//       </footer>
//     </MyContainer>
//   );
// };

// export default Footer;

import React from "react";
import MyContainer from "./MyContainer";
import { Link } from "react-router";
import Animotion from "../Motion/Animotion";

const Footer = () => {
  return (
    <Animotion>
      <MyContainer>
        <footer className="footer sm:footer-horizontal bg-[#1A1F2C] text-white/70 p-10 border-t-2 border-amber-300 flex flex-col">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
            {/* Main Footer Content */}
            <nav className="flex flex-col gap-2">
              <Link to={"/"} className="text-xl font-bold ml-2">
                GAME<span className="text-[#1db0b0]">HUB</span>
                <p className="hover:text-pink-500 font-semibold text-sm mt-2">
                  GameHub is your ultimate gaming destination <br />
                  discover top-rated games, explore new adventures, <br /> and
                  connect with the global gaming community in style.
                </p>
              </Link>
            </nav>{" "}
            <nav className="flex flex-col gap-2">
              <h6 className="text-xl font-bold text-white/70 mb-2">
                Developer
              </h6>
              <a className="hover:text-pink-500 font-semibold cursor-pointer">
                Game Developers Portal
              </a>
              <a className="hover:text-pink-500 font-semibold cursor-pointer">
                API Documentation
              </a>
              <a className="hover:text-pink-500 font-semibold cursor-pointer">
                Submit Your Game
              </a>
              <a className="hover:text-pink-500 font-semibold cursor-pointer">
                Partner with Us
              </a>
            </nav>
            <nav className="flex flex-col gap-2">
              <h6 className="text-xl font-bold text-white/70 mb-2">
                Quick Links
              </h6>
              <Link to={"/"} className="hover:text-pink-500 font-semibold">
                Home
              </Link>
              <Link to={"/games"} className="hover:text-pink-500 font-semibold">
                Games
              </Link>
              <Link to={"/about"} className="hover:text-pink-500 font-semibold">
                About
              </Link>
              <Link
                to={"/contact"}
                className="hover:text-pink-500 font-semibold"
              >
                Contact
              </Link>
            </nav>

            <nav className="flex flex-col gap-2">
              <h6 className="text-xl font-bold text-white/70 mb-2">Support</h6>
              <p className="hover:text-pink-500 font-semibold cursor-pointer">
                Customer Support
              </p>
              <Link
                to={"/contact"}
                className="hover:text-pink-500 font-semibold cursor-pointer"
              >
                Email: support@gamehub.com
              </Link>
              <Link
                to={"/contact"}
                className="hover:text-pink-500 font-semibold cursor-pointer"
              >
                Phone: +8801888-456789
              </Link>
            </nav>
            <nav className="flex flex-col gap-2">
              <h6 className="text-xl font-bold text-white/70 mb-2">Legal</h6>
              <a className="hover:text-pink-500 font-semibold cursor-pointer">
                Terms & Condition
              </a>
              <a className="hover:text-pink-500 font-semibold cursor-pointer">
                Privacy policy
              </a>
              <a className="hover:text-pink-500 font-semibold cursor-pointer">
                Cookie policy
              </a>
              <a className="hover:text-pink-500 font-semibold cursor-pointer">
                Refund Policy
              </a>
            </nav>
          </div>

          <div className="h-px w-full bg-gray-500"></div>

          {/* Copyright Line at the very bottom */}

          <div className="w-full flex justify-center items-center text-center text-sm text-white/90 mx-auto">
            &copy; 2025 All rights reserved | GameHub
          </div>
        </footer>
      </MyContainer>
    </Animotion>
  );
};

export default Footer;
