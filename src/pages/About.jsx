import React from "react";
import MyContainer from "../components/MyContainer";
import UseTitle from "../hook/UseTitle";
import Animotion from "../Motion/Animotion";

const About = () => {
  UseTitle("About || Gamehub");
  return (
    <Animotion>
      <MyContainer>
        <div className="">
          {/* Title */}
          <Animotion>
            {" "}
            <div className="font-semibold text-center my-20 space-y-2">
              {/* <h1 className="text-[#2C3E50] text-5xl font-bold">About GameHub</h1> */}
              <h1 className="text-3xl md:text-4xl font-bold">
                ABOUT <span className="text-[#1db0b0]">GAME</span>
                <span>-</span>
                <span className="text-[#1db0b0]">HUB</span>
              </h1>
              <p className="text-white/80">
                Connecting gamers, creators, and communities through the power
                of play
              </p>
            </div>
          </Animotion>

          <div className="space-y-5">
            {/* Our Mission */}
            <Animotion>
              <div className="bg-[#eef3fa] border border-gray-100 rounded-xl shadow-lg p-4 w-11/12 md:w-9/12 mx-auto space-y-2 cursor-pointer transform transition-transform duration-500 hover:scale-105">
                <h1 className="text-[#2C3E50] text-2xl font-bold text-center">
                  Our Mission
                </h1>
                <p className="text-[#45556C] hover:text-[#e6a014] text-center text-sm md:text-lg font-semibold">
                  GameHub was built with one goal in mind — to bring gamers
                  together. Whether you’re a casual player, content creator, or
                  game developer, our mission is to create a space where passion
                  for gaming becomes connection, collaboration, and creativity.
                </p>
              </div>
            </Animotion>

            {/* Makes Us Different */}
            <Animotion>
              <div className="bg-[#eef3fa] border border-gray-100 rounded-xl shadow-lg p-4 w-11/12 md:w-9/12 mx-auto space-y-2 cursor-pointer transform transition-transform duration-500 hover:scale-105">
                <h1 className="text-[#2C3E50] text-2xl font-bold text-center">
                  What Makes Us Different
                </h1>
                <p className="text-[#45556C] hover:text-[#e6a014] text-center text-sm md:text-lg font-semibold">
                  <span className="font-bold">
                    🕹️ Community-Driven Experience:
                  </span>{" "}
                  We focus on people, not just games — helping you find
                  communities and creators that match your interests. <br />
                  <span className="font-bold">🎯 Curated Game Discovery:</span>
                  Explore detailed game profiles, studios, and genres with
                  transparent information and honest reviews. <br />
                  <span className="font-bold">📺 Creator Integration:</span>
                  Showcase your streams, clips, and content directly from your
                  GameHub profile — all in one place. <br />
                  <span className="font-bold">✨ Game-Inspired Design:</span>
                  Our sleek, interactive, and vibrant interface makes every
                  visit feel like part of the game.
                </p>
              </div>
            </Animotion>

            {/* Story */}
            <Animotion>
              <div className="bg-[#eef3fa] border border-gray-100 rounded-xl shadow-lg p-4 w-11/12 md:w-9/12 mx-auto space-y-2 mb-20 cursor-pointer transform transition-transform duration-500 hover:scale-105">
                <h1 className="text-[#2C3E50] text-2xl font-bold text-center">
                  Our Story
                </h1>
                <p className="text-[#45556C] hover:text-[#e6a014] text-center text-sm md:text-lg font-semibold">
                  Founded in 2025 by a team of passionate gamers and developers,
                  GameHub started as a small project to make game discovery and
                  community building more meaningful. Tired of disconnected
                  platforms and scattered content, we envisioned a unified hub
                  where every gamer could belong. Today, GameHub connects
                  thousands of gamers and creators worldwide — turning shared
                  interests into friendships, collaborations, and unforgettable
                  gaming moments.
                </p>
              </div>
            </Animotion>
          </div>
        </div>
      </MyContainer>
    </Animotion>
  );
};

export default About;
