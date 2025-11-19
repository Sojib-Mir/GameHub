import React, { useState, useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import MyContainer from "../components/MyContainer";
import { FaEye } from "react-icons/fa";
import { IoEyeOff } from "react-icons/io5";
import { toast } from "react-toastify";
import { AuthContext } from "../Context/AuthContext";
import UseTitle from "../hook/UseTitle";
import Animotion from "../Motion/Animotion";

const Login = () => {
  UseTitle("Login || Gamehub");
  const [showPassword, SetShowPassword] = useState(false);
  const {
    loginEmailAndPassword,
    loginGoogle,
    logoutUser,
    setLoading,
    setUser,
  } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogIn = (e) => {
    e.preventDefault();
    const email = e.target.email?.value;
    const password = e.target.password?.value;

    loginEmailAndPassword(email, password)
      .then((res) => {
        setLoading(false);

        if (!res.user?.emailVerified) {
          toast.error(
            "Your email is not verified. Please verify your email first."
          );
          logoutUser();
          return;
        }
        setUser(res.user);
        toast.success("Login successful");
        navigate(location.state || "/");
      })
      .catch((er) => {
        toast.error(er.message);
        setLoading(false);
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
   <Animotion> <div className="min-h-[calc(100vh-20px)] flex mx-auto items-center justify-center relative overflow-hidden">
      <MyContainer>
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center mx-auto gap-10 p-6 lg:p-10 ">
          {/* Login Card */}
          <div className="w-full max-w-md border border-gray-200 shadow-2xl rounded-2xl p-8">
            <form onSubmit={handleLogIn} className="space-y-5">
              <h2 className="text-2xl font-bold mb-2 text-center">
                Please <span className="text-[#49b5b5]">Login</span>
              </h2>
              <p className="text-sm text-blue-500 text-center">with Gamehub</p>

              {/* Email */}
              <div>
                <label className="block text-sm mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="example@email.com"
                  className="input input-bordered w-full placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  required
                />
              </div>

              {/* Password field */}
              <div className="relative space-y-2">
                <label className="block text-sm mb-1">Password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="password"
                  className="input input-bordered w-full placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  required
                />
                <span
                  onClick={() => SetShowPassword(!showPassword)}
                  className="absolute right-3 top-9 cursor-pointer z-50"
                >
                  {showPassword ? <IoEyeOff /> : <FaEye />}
                </span>

                {/* Forget password */}
                <Link
                  to={"/forget-password"}
                  type="button"
                  className="hover:underline cursor-pointer hover:text-blue-500 text-sm"
                >
                  Forget Password?
                </Link>
              </div>

              {/* Submit */}
              <button type="submit" className="btn btn-primary w-full">
                Login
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
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  alt="google"
                  className="w-5 h-5"
                />
                Continue with Google
              </button>

              {/* Register link */}
              <p className="text-center text-sm font-semibold mt-3">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="text-purple-500 hover:text-blue-500 underline"
                >
                  Register
                </Link>
              </p>
            </form>
          </div>
        </div>
      </MyContainer>
    </div></Animotion>
  );
};

export default Login;
