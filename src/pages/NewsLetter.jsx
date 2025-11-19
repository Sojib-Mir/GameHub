import React, { useState } from "react";
import { toast } from "react-toastify";
import Animotion from "../Motion/Animotion";

const NewsLetter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter a valid email!");
      return;
    }

    toast.success("Thanks for Subscribed!");
    setEmail("");
  };

  return (
    <Animotion><div className="bg-[#124248] text-white py-10 mt-10">
      <div className="max-w-3xl mx-auto text-center px-5">
        <h2 className="text-xl md:text-2xl font-bold mb-3">
          Join Our Newsletter
        </h2>
        <p className="text-gray-300 text-sm mb-6">
          Get the latest game updates, exclusive offers, and news from GameHub
          straight to your inbox.
        </p>

        <form
          onSubmit={handleSubmit}
          className="flex flex-row justify-center items-center"
        >
          <div className="join">
            <div>
              <label className="input validator join-item">
                <svg
                  className="h-[1em] opacity-50"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <g
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="2.5"
                    fill="none"
                    stroke="currentColor"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                  </g>
                </svg>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className=" text-purple-500 font-semibold text-sm placeholder-gray-400 pr-15"
                />
              </label>
            </div>
            <button type="submit" className="btn btn-primary join-item">
              Subscribe
            </button>
          </div>
        </form>
      </div>
    </div></Animotion>
  );
};

export default NewsLetter;
