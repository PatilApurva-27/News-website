
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import {
  FiShield,
  FiArrowLeft,
  FiAlertCircle,
  FiCheckCircle,
  FiX,
  FiCopy,
} from "react-icons/fi";

import {
  verifyAdminPasswordResetOtp,
  requestAdminPasswordReset,
} from "../services/adminAuth";

function VerifyOtp() {
  const navigate = useNavigate();
  const location = useLocation();

  // Get admin email from the previous page.
  const email =
    location.state?.email ||
    sessionStorage.getItem("digitaly_admin_reset_email") ||
    "";

  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [showOtpPopup, setShowOtpPopup] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState("");

  const handleOtpChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 6);

    setOtp(value);
    setError("");
  };

  // VERIFY OTP
  const handleVerify = (e) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Admin email not found. Please start the password reset process again.");
      return;
    }

    if (!otp) {
      setError("Please enter the verification OTP.");
      return;
    }

    if (!/^\d{6}$/.test(otp)) {
      setError("OTP must contain exactly 6 digits.");
      return;
    }

    setLoading(true);

    try {
      // Function expects email first and OTP second.
      const result = verifyAdminPasswordResetOtp(email, otp);

      if (result !== true) {
        throw new Error("OTP verification failed. Please try again.");
      }

      // OTP verified successfully.
      navigate("/reset-password", {
        replace: true,
        state: {
          email,
          purpose: "admin-password-reset",
        },
      });
    } catch (err) {
      setError(err.message || "OTP verification failed.");
    } finally {
      setLoading(false);
    }
  };

  // RESEND OTP
  const handleResendOtp = () => {
    setError("");

    if (!email) {
      setError("Admin email not found. Please start the password reset process again.");
      return;
    }

    try {
      const result = requestAdminPasswordReset(email);

      setOtp("");
      setGeneratedOtp(String(result.demoOtp));
      setShowOtpPopup(true);
    } catch (err) {
      setError(err.message || "Unable to resend OTP.");
    }
  };

  // COPY OTP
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
            <FiShield size={30} />
          </div>
        </div>

        {/* HEADING */}
        <div className="text-center mt-5">
          <h2 className="text-2xl font-bold text-slate-900">
            Verify OTP
          </h2>

          <p className="text-slate-500 text-sm mt-2">
            Enter the six-digit OTP generated for your admin account.
          </p>

          {email && (
            <p className="text-sm text-slate-700 font-medium mt-3">
              {email}
            </p>
          )}
        </div>

        {/* OTP FORM */}
        <form onSubmit={handleVerify} className="mt-7" noValidate>
          <div>
            <label
              htmlFor="admin-otp"
              className="block text-sm font-semibold text-slate-700 mb-2"
            >
              Verification OTP
            </label>

            <input
              id="admin-otp"
              name="otp"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              value={otp}
              onChange={handleOtpChange}
              onPaste={(e) => {
                e.preventDefault();

                const pastedValue = e.clipboardData
                  .getData("text")
                  .replace(/\D/g, "")
                  .slice(0, 6);

                setOtp(pastedValue);
                setError("");
              }}
              placeholder="Enter 6-digit OTP"
              autoFocus
              className={`w-full border rounded-xl py-3 px-4 text-center text-2xl font-bold tracking-[0.5em] outline-none transition focus:ring-2 ${
                error
                  ? "border-red-500 focus:border-red-500 focus:ring-red-100"
                  : "border-slate-300 focus:border-red-500 focus:ring-red-100"
              }`}
            />

            {error && (
              <p className="flex items-center gap-1 text-xs text-red-600 mt-2">
                <FiAlertCircle className="shrink-0" size={14} />
                {error}
              </p>
            )}
          </div>

          {/* SUBMIT OTP */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-6 bg-red-600 hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition"
          >
            {loading ? "Verifying OTP..." : "Submit OTP"}
          </button>
        </form>

        {/* RESEND OTP */}
        <div className="text-center mt-6">
          <button
            type="button"
            onClick={handleResendOtp}
            className="text-sm font-semibold text-red-600 hover:text-red-700 transition"
          >
            Resend OTP
          </button>
        </div>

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

      {/* RESEND OTP POPUP */}
      {showOtpPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-7 sm:p-8">

            <button
              type="button"
              onClick={() => setShowOtpPopup(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 transition"
              aria-label="Close popup"
            >
              <FiX size={22} />
            </button>

            <div className="flex justify-center">
              <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                <FiCheckCircle size={34} />
              </div>
            </div>

            <div className="text-center mt-5">
              <h2 className="text-2xl font-bold text-slate-900">
                OTP Resent Successfully!
              </h2>

              <p className="text-slate-500 text-sm mt-2">
                Your new admin verification OTP has been generated.
              </p>
            </div>

            <div className="mt-6">
              <p className="text-sm font-semibold text-slate-700 text-center mb-3">
                Your New Demo OTP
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

            <p className="text-xs text-slate-500 text-center mt-4">
              This OTP is valid for 5 minutes.
            </p>

            <button
              type="button"
              onClick={() => setShowOtpPopup(false)}
              className="w-full mt-7 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-xl transition"
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default VerifyOtp;
