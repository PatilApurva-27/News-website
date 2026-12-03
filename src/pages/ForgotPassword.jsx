
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FiMail,
  FiArrowLeft,
  FiLock,
  FiAlertCircle,
  FiCheckCircle,
  FiX,
  FiCopy,
} from "react-icons/fi";

import { requestAdminPasswordReset } from "../services/adminAuth";

function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [showOtpPopup, setShowOtpPopup] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState("");

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedEmail) {
      setError("Please enter your registered admin email address.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    try {
      const result = requestAdminPasswordReset(trimmedEmail);

      setEmail(result.email);
      setGeneratedOtp(String(result.demoOtp));
      setShowOtpPopup(true);
    } catch (err) {
      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Continue to OTP verification
  const handleContinue = () => {
    if (!generatedOtp) {
      setError("Please generate an OTP before continuing.");
      return;
    }

    setShowOtpPopup(false);

    navigate("/verify-otp", {
      replace: true,
      state: {
        email: email.trim().toLowerCase(),
        purpose: "admin-password-reset",
      },
    });
  };

  // Copy OTP
  const handleCopyOtp = async () => {
    try {
      await navigator.clipboard.writeText(generatedOtp);
    } catch {
      setError("Unable to copy OTP. Please copy it manually.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-8">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-7 sm:p-9">

        {/* LOGO */}
        <Link
          to="/"
          className="block text-center text-3xl font-extrabold text-slate-950 tracking-wide"
        >
          DIGITALY<span className="text-red-600">.</span>
        </Link>

        <p className="text-center text-sm text-slate-500 mt-2">
          Admin Management Portal
        </p>

        {/* ICON */}
        <div className="flex justify-center mt-8">
          <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center text-red-600">
            <FiLock size={30} />
          </div>
        </div>

        {/* HEADING */}
        <div className="text-center mt-5">
          <h2 className="text-2xl font-bold text-slate-900">
            Forgot Password?
          </h2>

          <p className="text-slate-500 text-sm mt-2">
            Enter your registered admin email address. We will
            generate an OTP to verify your account.
          </p>
        </div>

        {/* EMAIL FORM */}
        <form onSubmit={handleSubmit} className="mt-7" noValidate>

          <div>
            <label
              htmlFor="admin-email"
              className="block text-sm font-semibold text-slate-700 mb-2"
            >
              Admin Email Address
            </label>

            <div className="relative">

              <FiMail
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={19}
              />

              <input
                id="admin-email"
                name="email"
                type="email"
                value={email}
                onChange={handleEmailChange}
                placeholder="Enter your registered admin email"
                autoComplete="email"
                className={`w-full border rounded-xl py-3 pl-12 pr-4 outline-none transition focus:ring-2 ${
                  error
                    ? "border-red-500 focus:border-red-500 focus:ring-red-100"
                    : "border-slate-300 focus:border-red-500 focus:ring-red-100"
                }`}
              />

            </div>

            {error && (
              <p className="flex items-center gap-1 text-xs text-red-600 mt-2">
                <FiAlertCircle size={14} />
                {error}
              </p>
            )}
          </div>

          {/* SEND OTP BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-6 bg-red-600 hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition"
          >
            {loading ? "Generating OTP..." : "Send OTP"}
          </button>

        </form>

        {/* BACK TO LOGIN */}
        <div className="text-center mt-7">
          <Link
            to="/admin/login"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-red-600 transition"
          >
            <FiArrowLeft size={16} />
            Back to Admin Login
          </Link>
        </div>

      </div>

      {/* OTP SUCCESS POPUP */}
      {showOtpPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">

          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-7 sm:p-8">

            {/* CLOSE BUTTON */}
            <button
              type="button"
              onClick={() => setShowOtpPopup(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 transition"
              aria-label="Close popup"
            >
              <FiX size={22} />
            </button>

            {/* SUCCESS ICON */}
            <div className="flex justify-center">
              <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                <FiCheckCircle size={34} />
              </div>
            </div>

            {/* HEADING */}
            <div className="text-center mt-5">
              <h2 className="text-2xl font-bold text-slate-900">
                OTP Generated Successfully!
              </h2>

              <p className="text-slate-500 text-sm mt-2">
                Your admin password reset OTP has been generated.
              </p>
            </div>

            {/* EMAIL */}
            <div className="mt-6 bg-slate-50 rounded-xl p-4 text-center">
              <p className="text-xs text-slate-500 mb-1">
                Registered Admin Email
              </p>

              <p className="text-sm font-semibold text-slate-800 break-all">
                {email}
              </p>
            </div>

            {/* OTP DISPLAY */}
            <div className="mt-5">
              <p className="text-sm font-semibold text-slate-700 text-center mb-3">
                Your Demo OTP
              </p>

              <div className="flex items-center justify-center gap-3 bg-red-50 border border-red-200 rounded-xl p-4">

                <span className="text-3xl font-extrabold tracking-[0.3em] text-red-600">
                  {generatedOtp}
                </span>

                <button
                  type="button"
                  onClick={handleCopyOtp}
                  className="p-2 rounded-lg bg-white text-slate-600 hover:text-red-600 border border-slate-200 transition"
                  title="Copy OTP"
                  aria-label="Copy OTP"
                >
                  <FiCopy size={19} />
                </button>

              </div>
            </div>

            {/* EXPIRY */}
            <p className="text-xs text-slate-500 text-center mt-4">
              This OTP is valid for 5 minutes.
            </p>

            {/* CONTINUE */}
            <button
              type="button"
              onClick={handleContinue}
              className="w-full mt-7 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-xl transition"
            >
              Continue to Verify OTP
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default ForgotPassword;
