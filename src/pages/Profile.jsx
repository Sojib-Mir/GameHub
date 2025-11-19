// import React, { use } from "react";
// import { toast } from "react-toastify";

// import { AuthContext } from "../Context/AuthContext";
// import { useNavigate } from "react-router";

// const Profile = () => {
//   const { logoutUser, user, setUser } = use(AuthContext);
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logoutUser()
//       .then(() => {
//         toast.success("Logout Successful");
//         setUser(null);
//         navigate("/login");
//       })
//       .catch((er) => {
//         toast.error(er.message);
//       });
//   };

//   const handleProfileUpdate = () => {
//     navigate("/profile-update");
//   };

//   return (
//     <div>
//       <title>Profile || Gamehub</title>
//       <div className="text-center space-y-3 border border-gray-200 rounded w-11/12 md:w-3/12 mx-auto my-10 py-5">
//         <h1 className="font-bold text-4xl mb-8">👤 My Profile</h1>
//         <img
//           src={
//             user?.photoURL ||
//             "https://img.icons8.com/external-vitaliy-gorbachev-flat-vitaly-gorbachev/58/external-man-social-media-vitaliy-gorbachev-flat-vitaly-gorbachev-1.png"
//           }
//           alt="Logo"
//           className="h-20 w-20 rounded-full mx-auto"
//         />
//         <h2 className="font-semibold">
//           <span className="font-bold">Name:</span> {user?.displayName}
//         </h2>
//         <p className="font-semibold">
//           <span className="font-bold">Email:</span> {user?.email}
//         </p>
//         <div className="flex justify-around items-center mt-10">
//           <button onClick={handleLogout} className="btn btn-primary px-10">
//             LogOut
//           </button>
//           <button
//             onClick={handleProfileUpdate}
//             className="btn btn-outline px-5"
//           >
//             Update Profile
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Profile;

import React, { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";
import UseTitle from "../hook/UseTitle";
import Animotion from "../Motion/Animotion";

const Profile = () => {
  UseTitle("My-Profile || Gamehub");
  const { user, logoutUser, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser()
      .then(() => {
        setUser(null);
        toast.success("Logout successful!");
        navigate("/login");
      })
      .catch((err) => toast.error(err.message));
  };

  return (
    <Animotion><div className="w-11/12 md:w-3/12 mx-auto my-10 py-6 border border-gray-500/10 rounded-xl hover:shadow shadow-pink-500 text-center space-y-4 bg-red-800/5">
      <h1 className="text-3xl font-bold">
        <span className="invert">👤</span> My Profile
      </h1>
      <img
        src={
          user?.photoURL ||
          "https://img.icons8.com/external-vitaliy-gorbachev-flat-vitaly-gorbachev/58/external-man-social-media-vitaliy-gorbachev-flat-vitaly-gorbachev-1.png"
        }
        alt="Profile"
        className="w-24 h-24 rounded-full border border-purple-600 mx-auto"
      />
      <h2 className="font-semibold text-lg">
        <span className="font-bold">Name:</span>{" "}
        {user?.displayName || "Game Hub"}
      </h2>
      <p className="font-semibold">
        <span className="font-bold">Email:</span> {user?.email || "N/A"}
      </p>

      <div className="flex justify-around items-center mt-6">
        <button
          onClick={handleLogout}
          className="btn btn-error hover:bg-red-500 hover:text-white font-bold"
        >
          Logout
        </button>
        <button
          onClick={() => navigate("/profile-update")}
          className="btn btn-outline hover:btn-success hover:font-bold"
        >
          Update
        </button>
      </div>
    </div></Animotion>
  );
};

export default Profile;
