
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FiLock,
  FiArrowLeft,
  FiEye,
  FiEyeOff,
  FiAlertCircle,
  FiCheckCircle,
} from "react-icons/fi";

import { resetAdminPassword } from "../services/adminAuth";

function ResetPassword() {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);

    setErrors((previous) => ({
      ...previous,
      password: "",
      general: "",
    }));

    setSuccess("");
  };

  const handleConfirmPasswordChange = (e) => {
    setConfirmPassword(e.target.value);

    setErrors((previous) => ({
      ...previous,
      confirmPassword: "",
      general: "",
    }));

    setSuccess("");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!password) {
      newErrors.password = "Please enter a new password.";
    } else if (password.length < 8) {
      newErrors.password =
        "Password must contain at least 8 characters.";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword =
        "Please confirm your new password.";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (loading) return;

    setErrors({});
    setSuccess("");

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    try {
      resetAdminPassword(password);

      setSuccess(
        "Your admin password has been reset successfully. Redirecting to Admin Login..."
      );

      setTimeout(() => {
        navigate("/admin/login", {
          replace: true,
          state: {
            passwordResetSuccess: true,
          },
        });
      }, 1500);
    } catch (err) {
      setErrors({
        general:
          err.message ||
          "Unable to reset your password. Please try again.",
      });

      setLoading(false);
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
            Reset Password
          </h2>

          <p className="text-slate-500 text-sm mt-2">
            Create a new password for your admin account.
          </p>
        </div>

        {/* SUCCESS MESSAGE */}
        {success && (
          <div className="flex items-start gap-2 bg-green-50 border border-green-200 text-green-700 rounded-xl p-3 mt-6 text-sm">
            <FiCheckCircle className="shrink-0 mt-0.5" />
            <span>{success}</span>
          </div>
        )}

        {/* PASSWORD FORM */}
        <form onSubmit={handleSubmit} className="mt-7" noValidate>

          {/* NEW PASSWORD */}
          <div>
            <label
              htmlFor="new-admin-password"
              className="block text-sm font-semibold text-slate-700 mb-2"
            >
              New Password
            </label>

            <div className="relative">
              <FiLock
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={19}
              />

              <input
                id="new-admin-password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={handlePasswordChange}
                placeholder="Enter new password"
                autoComplete="new-password"
                className={`w-full border rounded-xl py-3 pl-12 pr-12 outline-none transition focus:ring-2 ${
                  errors.password
                    ? "border-red-500 focus:border-red-500 focus:ring-red-100"
                    : "border-slate-300 focus:border-red-500 focus:ring-red-100"
                }`}
              />

              {/* PASSWORD VISIBILITY ICON */}
              <button
                type="button"
                onClick={() =>
                  setShowPassword((previous) => !previous)
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-red-600 transition"
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
              >
                {showPassword ? (
                  <FiEye size={19} />
                ) : (
                  <FiEyeOff size={19} />
                )}
              </button>
            </div>

            {errors.password && (
              <p className="flex items-center justify-end gap-1 text-xs text-red-600 mt-1.5 text-right">
                <FiAlertCircle className="shrink-0" size={14} />
                {errors.password}
              </p>
            )}

            <p className="text-xs text-slate-400 mt-2">
              Password must contain at least 8 characters.
            </p>
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="mt-5">
            <label
              htmlFor="confirm-admin-password"
              className="block text-sm font-semibold text-slate-700 mb-2"
            >
              Confirm New Password
            </label>

            <div className="relative">
              <FiLock
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={19}
              />

              <input
                id="confirm-admin-password"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={handleConfirmPasswordChange}
                placeholder="Confirm new password"
                autoComplete="new-password"
                className={`w-full border rounded-xl py-3 pl-12 pr-12 outline-none transition focus:ring-2 ${
                  errors.confirmPassword || errors.general
                    ? "border-red-500 focus:border-red-500 focus:ring-red-100"
                    : "border-slate-300 focus:border-red-500 focus:ring-red-100"
                }`}
              />

              {/* CONFIRM PASSWORD VISIBILITY ICON */}
              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword((previous) => !previous)
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-red-600 transition"
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
              >
                {showConfirmPassword ? (
                  <FiEye size={19} />
                ) : (
                  <FiEyeOff size={19} />
                )}
              </button>
            </div>

            {errors.confirmPassword && (
              <p className="flex items-center justify-end gap-1 text-xs text-red-600 mt-1.5 text-right">
                <FiAlertCircle className="shrink-0" size={14} />
                {errors.confirmPassword}
              </p>
            )}

            {errors.general && (
              <p className="flex items-center justify-end gap-1 text-xs text-red-600 mt-1.5 text-right">
                <FiAlertCircle className="shrink-0" size={14} />
                {errors.general}
              </p>
            )}
          </div>

          {/* RESET PASSWORD BUTTON */}
          <button
            type="submit"
            disabled={loading || Boolean(success)}
            className="w-full mt-7 bg-red-600 hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition"
          >
            {loading ? "Updating Password..." : "Reset Password"}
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
    </div>
  );
}

export default ResetPassword;
