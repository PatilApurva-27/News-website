
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FiLogOut,
  FiUser,
  FiFileText,
  FiX,
  FiAlertTriangle,
} from "react-icons/fi";

import {
  getLoggedInUser,
  logoutUser,
} from "../services/userAuthService";

function UserDashboard() {
  const navigate = useNavigate();

  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const user = getLoggedInUser();

  // Redirect if user is not logged in
  useEffect(() => {
    if (!user || user.role !== "user") {
      navigate("/user/login", { replace: true });
    }
  }, [user, navigate]);

  // Confirm logout
  const handleLogout = () => {
    logoutUser();
    setShowLogoutModal(false);

    navigate("/user/login", {
      replace: true,
    });
  };

  // Show redirect message while checking user
  if (!user || user.role !== "user") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <p className="text-slate-600">
          Redirecting to login...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">

      {/* HEADER */}
      <header className="flex items-center justify-between bg-slate-950 px-6 py-5 text-white">

        {/* LOGO */}
        <h1
          onClick={() => navigate("/")}
          className="cursor-pointer text-2xl font-extrabold tracking-wide"
        >
          DIGITALY<span className="text-red-500">.</span>
        </h1>

        {/* LOGOUT BUTTON */}
        <button
          type="button"
          onClick={() => setShowLogoutModal(true)}
          className="flex cursor-pointer items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-white transition hover:bg-red-700"
        >
          <FiLogOut size={18} />
          Logout
        </button>

      </header>

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-7xl px-5 py-12">

        {/* WELCOME CARD */}
        <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">

          {/* USER INFORMATION */}
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
              <FiUser size={28} />
            </div>

            <div className="text-center sm:text-left">

              <h2 className="text-2xl font-bold text-slate-900">
                Welcome, {user.name}!
              </h2>

              <p className="mt-1 text-slate-500">
                You are successfully logged in to DIGITALY.
              </p>

            </div>

          </div>

          {/* ACCOUNT DETAILS */}
          <div className="mt-8 border-t border-slate-200 pt-6">

            <h3 className="text-lg font-bold text-slate-900">
              Account Details
            </h3>

            <div className="mt-4 space-y-3">

              <p className="text-slate-600">
                <span className="font-semibold text-slate-800">
                  Name:
                </span>{" "}
                {user.name}
              </p>

              <p className="text-slate-600">
                <span className="font-semibold text-slate-800">
                  Email:
                </span>{" "}
                {user.email}
              </p>

              <p className="text-slate-600">
                <span className="font-semibold text-slate-800">
                  Account Type:
                </span>{" "}
                {user.role}
              </p>

            </div>

          </div>

          {/* READ NEWS BUTTON */}
          <div className="mt-8 border-t border-slate-200 pt-6">

            <h3 className="mb-2 text-lg font-bold text-slate-900">
              Explore DIGITALY
            </h3>

            <p className="mb-5 text-slate-500">
              Read the latest news, explore categories and stay informed.
            </p>

            <button
              type="button"
              onClick={() => navigate("/")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
            >
              <FiFileText size={18} />
              Read Latest News
            </button>

          </div>

        </div>

      </main>

      {/* LOGOUT CONFIRMATION MODAL */}
      {showLogoutModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4"
          onClick={() => setShowLogoutModal(false)}
        >

          <div
            className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >

            {/* CLOSE BUTTON */}
            <button
              type="button"
              onClick={() => setShowLogoutModal(false)}
              className="absolute right-4 top-4 cursor-pointer text-slate-400 transition hover:text-slate-700"
              aria-label="Close confirmation"
            >
              <FiX size={22} />
            </button>

            {/* WARNING ICON */}
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600">
              <FiAlertTriangle size={30} />
            </div>

            {/* MODAL CONTENT */}
            <div className="mt-5 text-center">

              <h2 className="text-2xl font-bold text-slate-900">
                Confirm Logout
              </h2>

              <p className="mt-3 leading-relaxed text-slate-500">
                Are you sure you want to logout from your DIGITALY account?
              </p>

            </div>

            {/* MODAL ACTIONS */}
            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row">

              {/* CANCEL */}
              <button
                type="button"
                onClick={() => setShowLogoutModal(false)}
                className="w-full cursor-pointer rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Cancel
              </button>

              {/* CONFIRM LOGOUT */}
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700"
              >
                <FiLogOut size={18} />
                Yes, Logout
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default UserDashboard;
