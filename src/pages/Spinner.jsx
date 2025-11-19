import React from "react";
import Animotion from "../Motion/Animotion";

const Spinner = () => {
  return (
    <Animotion>
      <div className="flex items-center justify-center min-h-screen">
      <div className="relative w-20 h-20 rounded-full animate-spin border-t-4 border-b-4 border-transparent border-t-pink-500 border-b-blue-500 shadow-[0_0_20px_#ff00ff,0_0_40px_#00ffff,0_0_60px_#ff00ff]">
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-green-400 border-b-yellow-400 animate-spin-[reverse] shadow-[0_0_10px_#00ff00,0_0_20px_#ffff00]"></div>
      </div>
    </div>
    </Animotion>
  );
};

export default Spinner;
