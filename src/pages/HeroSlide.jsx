import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { useLoaderData } from "react-router";
import Animotion from "../Motion/Animotion";

const HeroSlide = () => {
  const data = useLoaderData();

  return (
    <Animotion>
      <div className="w-11/12 sm:w-full max-w-6xl mx-auto my-5">
        <div className="relative rounded-xl sm:rounded-2xl overflow-hidden shadow-lg h-[250px] sm:h-[300px] md:h-[400px] lg:h-[500px]">
          <Swiper
            modules={[Autoplay]}
            spaceBetween={0}
            slidesPerView={1}
            autoplay={{ delay: 2000, disableOnInteraction: false }}
            loop={true}
            className="h-full"
          >
            {data.map((game, index) => (
              <SwiperSlide key={index}>
                <div className="relative w-full h-full">
                  <img
                    src={game.coverPhoto}
                    alt={game.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/50"></div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4 sm:px-6 md:px-8">
                    <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-3 drop-shadow-lg">
                      {game.title}
                    </h2>
                    <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl mb-4 max-w-[90%] md:max-w-2xl drop-shadow-md">
                      {game.description}
                    </p>
                    <a
                      href={game.downloadLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-2 rounded-xl text-sm sm:text-base md:text-lg transition-all duration-200 drop-shadow-lg"
                    >
                      Play Now
                    </a>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </Animotion>
  );
};

export default HeroSlide;
