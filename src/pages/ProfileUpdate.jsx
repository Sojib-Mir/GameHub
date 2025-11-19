import React, { use, useRef } from "react";
import { toast } from "react-toastify";
import { AuthContext } from "../Context/AuthContext";
import { useNavigate } from "react-router";
import UseTitle from "../hook/UseTitle";
import Animotion from "../Motion/Animotion";

const ProfileUpdate = () => {
  UseTitle("Profile-Update || Gamehub");
  const nameRef = useRef(null);
  const photoRef = useRef(null);
  const { user, setUser, profileUpdate } = use(AuthContext);
  const navigate = useNavigate();

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    const displayName = nameRef.current.value.trim();
    const photoURL = photoRef.current.value.trim();

    profileUpdate(displayName, photoURL)
      .then(() => {
        setUser({
          ...user,
          displayName,
          photoURL,
        });
        toast.success("Profile Update Successful!");
        navigate("/profile");
      })
      .catch((er) => {
        toast.error(er);
      });
  };

  return (
    <Animotion>
      <div className="space-y-3 border border-gray-50/1 rounded-xl w-11/12 md:w-3/12 mx-auto my-10 py-5 px-5 bg-yellow-400/2">
        <h1 className="font-bold text-3xl mb-8 text-center text-pink-400">
          Update Profile
        </h1>

        {/* name */}
        <div>
          <label className="block text-sm font-medium mb-1">Display Name</label>
          <input
            type="text"
            name="name"
            ref={nameRef}
            defaultValue={user?.displayName || ""}
            placeholder="Name"
            className="input input-bordered w-full placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400"
            required
          />
        </div>

        {/* photo */}
        <div>
          <label className="block text-sm font-medium mb-1">Photo URL</label>
          <input
            type="url"
            name="photo"
            ref={photoRef}
            defaultValue={user?.photoURL || ""}
            placeholder="Photo URL"
            className="input input-bordered w-full placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400"
            required
          />
        </div>

        <div className="flex justify-around items-center mt-10">
          <button
            onClick={handleUpdateProfile}
            className="btn btn-info hover:btn-success hover:text-white w-full px-15 font-bold"
          >
            Update Now
          </button>
        </div>
      </div>
    </Animotion>
  );
};

export default ProfileUpdate;
