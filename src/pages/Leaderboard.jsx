import React from "react";
import MyContainer from "../components/MyContainer";
import UseTitle from "../hook/UseTitle";
import Animotion from "../Motion/Animotion";

const Leaderboard = () => {
  UseTitle("Leaderboard || Gamehub");

  // data
  const players = [
    { name: "Alice", score: 1200 },
    { name: "Bob", score: 1150 },
    { name: "Charlie", score: 1100 },
    { name: "David", score: 1080 },
    { name: "Eve", score: 1050 },
    { name: "Frank", score: 1025 },
    { name: "Grace", score: 1000 },
    { name: "Hannah", score: 980 },
    { name: "Ian", score: 950 },
  ];

  return (
    <Animotion>
      <div className="min-h-150 md:min-h-[calc(100vh-100px)] flex items-center justify-center relative overflow-hidden">
        <MyContainer>
          <div className="w-11/12 mx-auto max-w-3xl backdrop-blur-lg shadow-2xl rounded-2xl px-8 py-4 md:my-6 border border-gray-200/10 ">
            <h2 className="text-3xl font-bold text-center text-purple-600 mb-6">
              🏆 Leaderboard
            </h2>
            <p className="text-center mb-6">
              Check out the top players and their scores.
            </p>

            <table className="w-full rounded-2xl table-auto border-collapse border border-gray-300 text-center">
              <thead>
                <tr className="bg-purple-800">
                  <th className="border border-gray-300 px-4 py-2 ">Rank</th>
                  <th className="border border-gray-300 px-4 py-2">Name</th>
                  <th className="border border-gray-300 px-4 py-2">Score</th>
                </tr>
              </thead>
              <tbody className="cursor-pointer ">
                {players.map((player, index) => (
                  <tr
                    key={index}
                    className="hover:bg-success hover:text-black hover:font-semibold"
                  >
                    <td className="border border-gray-300 px-4 py-2">
                      {index + 1}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {player.name}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {player.score}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </MyContainer>
      </div>
    </Animotion>
  );
};

export default Leaderboard;
