import React from "react";
import MyContainer from "../components/MyContainer";
import UseTitle from "../hook/UseTitle";
import Animotion from "../Motion/Animotion";

const Contact = () => {
  UseTitle("Contact || Gamehub");

  return (
    <Animotion>
      <MyContainer>
        <div className="w-11/12 md:w-9/12 mx-auto mt-15 mb-20 shadow-lg rounded-xl border border-gray-100/2 space-y-5 p-5 pb-20 bg-sky-400/5 hover:shadow-amber-400/20">
          <Animotion>
            {" "}
            <h1 className="text-3xl md:text-5xl text-pink-400 font-bold text-center py-10">
              <span className="invert">🎮</span> Contact Us
            </h1>
          </Animotion>

          {/* Email Info */}
          <Animotion>
            <div className="bg-[#eef3fa] border border-gray-100 rounded-lg w-full md:w-11/12 mx-auto p-3 shadow-lg flex flex-cl md:flex-row justify-between items-center cursor-pointer transform transition-transform duration-500 hover:scale-103">
              {/* email */}
              <div>
                <h1 className="text-[#e6a014]">
                  <span className="font-bold text-lg">📧 Email:</span> <br />
                  support@gamehub.com
                </h1>
              </div>

              {/* Button */}
              <div>
                <button className="btn btn-secondary font-bold w-25 md:w-30 text-[9px] md:text-[12px]">
                  📤 Send Email
                </button>
              </div>
            </div>
          </Animotion>

          {/* Phone Info */}
          <Animotion>
            {" "}
            <div className="bg-[#eef3fa] border border-gray-100 rounded-lg w-full md:w-11/12 mx-auto p-3 shadow-lg flex flex-cl md:flex-row justify-between items-center cursor-pointer transform transition-transform duration-500 hover:scale-103">
              {/* phone */}
              <div>
                <h1 className="text-[#e6a014]">
                  <span className="font-bold text-lg">📞 Phone:</span> <br />
                  +8801987-654321
                </h1>
              </div>

              {/* Button */}
              <div>
                <button className="btn btn-neutral text-white font-bold w-30 text-[12px]">
                  <span className="invert">📞</span> Call Now
                </button>
              </div>
            </div>
          </Animotion>
        </div>
      </MyContainer>
    </Animotion>
  );
};

export default Contact;
