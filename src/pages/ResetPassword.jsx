import { sendPasswordResetEmail } from "firebase/auth";
import React from "react";
import { toast } from "react-toastify";
import { auth } from "../Firebase/firebase.config";
import { Link } from "react-router";
import UseTitle from "../hook/UseTitle";
import Animotion from "../Motion/Animotion";

const ResetPassword = () => {
  UseTitle("Forget-Password || Gamehub");
  const handleResetPassword = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    console.log(email);

    sendPasswordResetEmail(auth, email)
      .then(() => {
        toast.success("Email Send Successful");
        e.target.reset();

        setTimeout(() => {
          window.open("https://mail.google.com", "_blank");
        }, 1000);
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  return (
    <Animotion>
      <div className="min-h-screen flex justify-center items-center mx-auto">
        <div className="flex justify-center w-11/12 md:w-full items-center mx-auto max-w-md  border border-gray-200  shadow-xl rounded-2xl px-5 py-10">
          <form
            onSubmit={handleResetPassword}
            className="flex justify-center items-center mx-auto w-full"
          >
            <div className="text-center space-y-3 w-full">
              <h2 className="text-xl font-bold text-pink-600">
                Reset Your Password
              </h2>

              {/* email */}
              <div>
                <label className="block text-sm font-medium mb-1 text-start">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  className="input input-bordered bg-white/20 w-full placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400"
                  required
                />
              </div>

              <div className="flex justify-around items-center mx-auto">
                <button className="btn btn-secondary w-30">Submit</button>
                <Link to={"/login"} className="btn btn-primary w-30">
                  Go to Login
                </Link>
              </div>
            </div>
          </form>
        </div>
      </div>
    </Animotion>
  );
};

export default ResetPassword;
