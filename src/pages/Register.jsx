import React, { use, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { toast } from "react-toastify";
import { FaEye } from "react-icons/fa";
import { IoEyeOff } from "react-icons/io5";
import { AuthContext } from "../Context/AuthContext";
import MyContainer from "../components/MyContainer";
import UseTitle from "../hook/UseTitle";
import Animotion from "../Motion/Animotion";

const Register = () => {
  UseTitle("Register || Gamehub");

  const [showPassword, SetShowPassword] = useState(false);
  const emailRef = useRef(null);
  const {
    registerEmailAndPassword,
    profileUpdate,
    emailVerification,
    loginGoogle,
    logoutUser,
    setLoading,
    setUser,
  } = use(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleRegister = (e) => {
    e.preventDefault();
    const displayName = e.target.name?.value;
    const photoURL = e.target.photo?.value;
    const email = e.target.email?.value;
    const password = e.target.password?.value;

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters long.");
      return;
    }
    if (!/[A-Z]/.test(password)) {
      toast.error("Password must include at least one uppercase letter.");
      return;
    }
    if (!/[a-z]/.test(password)) {
      toast.error("Password must include at least one lowercase letter.");
      return;
    }

    registerEmailAndPassword(email, password)
      .then(() => {
        profileUpdate(displayName, photoURL)
          .then(() => {
            emailVerification()
              .then(() => {
                setLoading(false);

                logoutUser().then(() => {
                  toast.success(
                    "Registration successful. Please check your email to verify your account."
                  );
                  setUser(null);
                  navigate("/login");
                });
              })
              .catch((e) => {
                toast.error(e.message);
              });
          })
          .catch((e) => {
            toast.error(e.message);
          });
      })
      .catch((e) => {
        if (e.code === "auth/email-already-in-use") {
          toast.error(
            "This email is already registered. Please login instead."
          );
        } else if (e.code === "auth/weak-password") {
          toast.error(
            "Your password is too weak. Please use at least 6 characters."
          );
        } else if (e.code === "auth/invalid-email") {
          toast.error("Invalid email address. Please check and try again.");
        } else if (e.code === "auth/user-not-found") {
          toast.error(
            "No account found with this email. Please register first."
          );
        } else if (e.code === "auth/wrong-password") {
          toast.error("Incorrect password. Please try again.");
        } else if (e.code === "auth/user-disabled") {
          toast.error(
            "This account has been disabled. Please contact support."
          );
        } else if (e.code === "auth/too-many-requests") {
          toast.error("Too many login attempts. Please try again later.");
        } else if (e.code === "auth/operation-not-allowed") {
          toast.error(
            "This operation is currently not allowed. Please contact support."
          );
        } else if (e.code === "auth/network-request-failed") {
          toast.error(
            "Network error. Please check your internet connection and try again."
          );
        } else {
          toast.error(
            e.message || "An unexpected error occurred. Please try again."
          );
        }
      });
  };

  const handleGooglSignin = () => {
    loginGoogle()
      .then((res) => {
        setLoading(false);
        setUser(res.user);
        toast.success("Login successful");
        navigate(location.state || "/");
      })
      .catch((e) => {
        toast.error(e.message);
      });
  };

  return (
    <Animotion>
      {" "}
      <div className="min-h-[calc(100vh-20px)] flex mx-auto items-center justify-center relative overflow-hidden">
        <MyContainer>
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center mx-auto gap-10 p-6 lg:p-10">
            <div className="w-full max-w-md backdrop-blur-lg shadow-2xl rounded-2xl p-8 border border-gray-200">
              <form onSubmit={handleRegister} className="space-y-4">
                <h2 className="text-2xl font-bold mb-2 text-center">
                  Create An <span className="text-[#49b5b5]">Account</span>
                </h2>
                <p className="text-sm text-blue-500 text-center">
                  with gamehub
                </p>

                <div>
                  {/* name */}
                  <label className="block text-sm font-medium mb-1">Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    className="input input-bordered w-full placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400"
                  />
                </div>

                {/* photo */}
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Photo
                  </label>
                  <input
                    type="url"
                    name="photo"
                    placeholder="Photo URL"
                    className="input input-bordered w-full placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400"
                  />
                </div>

                {/* email */}
                <div>
                  <label className="block text-sm mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    ref={emailRef}
                    placeholder="example@email.com"
                    className="input input-bordered w-full placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    required
                  />
                </div>

                {/* password */}
                <div className="relative space-y-2">
                  {" "}
                  <label className="block text-sm mb-1">Password</label>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="password"
                    className="input input-bordered w-full placeholder-gray-400  focus:outline-none focus:ring-2 focus:ring-blue-400"
                    required
                  />
                  <span
                    onClick={() => SetShowPassword(!showPassword)}
                    className="absolute right-3 top-9 cursor-pointer z-50"
                  >
                    {showPassword ? <IoEyeOff /> : <FaEye />}
                  </span>
                </div>

                <button type="submit" className="btn btn-primary w-full">
                  Register
                </button>

                {/* Divider */}
                <div className="flex items-center justify-center gap-2 my-2">
                  <div className="h-px w-16 bg-gray-500"></div>
                  <span className="text-sm">or</span>
                  <div className="h-px w-16 bg-gray-500"></div>
                </div>

                {/* Google Login */}
                <button
                  onClick={handleGooglSignin}
                  type="button"
                  className="flex items-center justify-center gap-3 text-white bg-purple-900 px-5 py-2 rounded-lg w-full font-semibold hover:bg-purple-600 transition-colors cursor-pointer"
                >
                  <img
                    src="https://www.svgrepo.com/show/475656/google-color.svg "
                    alt="google"
                    className="w-5 h-5"
                  />
                  Continue with Google
                </button>

                <p className="text-center text-sm font-semibold mt-3">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="text-purple-500 hover:text-blue-500 underline"
                  >
                    Login
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </MyContainer>
      </div>
    </Animotion>
  );
};

export default Register;
