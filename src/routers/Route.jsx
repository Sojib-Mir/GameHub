import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Apps from "../pages/Apps";
import ResetPassword from "../pages/ResetPassword";
import App from "../pages/App";
import AppsDetails from "../pages/AppsDetails";
import Profile from "../pages/Profile";
import ProfileUpdate from "../pages/ProfileUpdate";
import PrivateRoute from "./PrivetRoute";
import HeroSlide from "../pages/HeroSlide";
import Spinner from "../pages/Spinner";
import { Suspense } from "react";
import ErrorPage from "../pages/ErrorPage";
import Leaderboard from "../pages/Leaderboard";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    hydrateFallbackElement: <Spinner />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<Spinner />}>
            <Home />
          </Suspense>
        ),
        loader: () => fetch("/app.json"),
      },
      {
        path: "/app",
        element: <App />,
      },
      {
        path: "/game-details/:id",
        element: (
          <PrivateRoute>
            <AppsDetails />
          </PrivateRoute>
        ),
        loader: () => fetch("/app.json"),
      },
      {
        path: "/games",
        element: <Apps />,
        loader: () => fetch("/app.json"),
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/profile",
        element: (
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        ),
      },
      {
        path: "/profile-update",
        element: (
          <PrivateRoute>
            <ProfileUpdate />
          </PrivateRoute>
        ),
      },
      {
        path: "/forget-password",
        element: <ResetPassword />,
      },
      {
        path: "/hero-slide",
        element: (
          <Suspense fallback={<Spinner />}>
            <HeroSlide />
          </Suspense>
        ),
        loader: () => fetch("/app.json"),
      },
      {
        path: "*",
        element: <ErrorPage />,
      },

      // Additional Route
      {
        path: "/leader-board",
        element: (
          <PrivateRoute>
            <Leaderboard />
          </PrivateRoute>
        ),
      },
    ],
  },
]);

export default router;
