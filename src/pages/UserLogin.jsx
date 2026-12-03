
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiAlertCircle,
  FiCheckCircle,
} from "react-icons/fi";

import { useTranslation } from "react-i18next";

import { loginUser } from "../services/userAuthService";

function UserLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const { t } = useTranslation();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
      general: "",
    }));

    setSuccess("");
  };

  // Validate login form
  const validateForm = () => {
    const newErrors = {};
    const email = formData.email.trim();

    if (!email) {
      newErrors.email = "Email address is required.";
    } else {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {
        newErrors.email = "Please enter a valid email address.";
      }
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Login using localStorage
  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrors({});
    setSuccess("");

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);

      const result = await loginUser({
        email: formData.email.trim(),
        password: formData.password,
        rememberMe,
      });

      if (!result.success) {
        throw new Error("Login failed. Please try again.");
      }

      setSuccess("Login successful! Redirecting...");

      // Navigate to user dashboard
      navigate("/userdashboard", {
        replace: true,
      });
    } catch (err) {
      setErrors({
        general: err.message || "Incorrect email address or password.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-slate-100 px-4 py-6">

      {/* CENTER LOGIN CARD */}
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white px-6 py-6 shadow-xl sm:px-9 sm:py-8">

        {/* LOGIN HEADING */}
        <div className="mb-6 text-center">
          <Link
            to="/"
            className="cursor-pointer text-2xl font-extrabold tracking-wide text-slate-900"
          >
            DIGITALY<span className="text-red-600">.</span>
          </Link>

          <h1 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">
            User Login
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Enter your credentials to access your account.
          </p>
        </div>

        {/* SUCCESS MESSAGE */}
        {success && (
          <div className="mb-4 flex items-start gap-3 rounded-lg border border-green-200 bg-green-50 px-3 py-3 text-green-700">
            <FiCheckCircle className="mt-0.5 shrink-0" />
            <p className="text-sm">{success}</p>
          </div>
        )}

        {/* GENERAL ERROR */}
        {errors.general && (
          <div className="mb-4 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-3 py-3 text-red-600">
            <FiAlertCircle className="mt-0.5 shrink-0" />
            <p className="text-sm">{errors.general}</p>
          </div>
        )}

        {/* LOGIN FORM */}
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>

          {/* EMAIL */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Email Address
            </label>

            <div className="relative">
              <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                autoComplete="username"
                className={`w-full rounded-lg border py-3 pl-11 pr-4 outline-none transition focus:ring-2 ${
                  errors.email
                    ? "border-red-500 focus:ring-red-100"
                    : "border-slate-300 focus:border-red-500 focus:ring-red-100"
                }`}
              />
            </div>

            {errors.email && (
              <p className="mt-1.5 flex items-center justify-end gap-1 text-right text-xs text-red-600">
                <FiAlertCircle className="shrink-0" />
                {errors.email}
              </p>
            )}
          </div>

          {/* PASSWORD */}
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Password
            </label>

            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                autoComplete="current-password"
                className={`w-full rounded-lg border py-3 pl-11 pr-12 outline-none transition focus:ring-2 ${
                  errors.password || errors.general
                    ? "border-red-500 focus:ring-red-100"
                    : "border-slate-300 focus:border-red-500 focus:ring-red-100"
                }`}
              />

              {/* PASSWORD VISIBILITY */}
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-slate-500 transition hover:text-red-600"
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
              >
                {showPassword ? (
                  <FiEye className="h-5 w-5" />
                ) : (
                  <FiEyeOff className="h-5 w-5" />
                )}
              </button>
            </div>

            {errors.password && (
              <p className="mt-1.5 flex items-center justify-end gap-1 text-right text-xs text-red-600">
                <FiAlertCircle className="shrink-0" />
                {errors.password}
              </p>
            )}
          </div>

          {/* REMEMBER ME AND FORGOT PASSWORD */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 accent-red-600"
              />

              Remember Me
            </label>

            <Link
              to="/forgot-password"
              className="cursor-pointer text-sm font-semibold text-red-600 hover:text-red-700"
            >
              Forgot Password?
            </Link>
          </div>

          {/* LOGIN BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-lg bg-red-600 py-3 font-bold text-white shadow-lg shadow-red-600/20 transition hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-red-400"
          >
            {loading ? (
              <>
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Signing In...
              </>
            ) : (
              <>
                Login to Account
                <FiArrowRight />
              </>
            )}
          </button>
        </form>

        {/* SIGNUP LINK */}
        <div className="mt-6 text-center">
          <p className="text-sm text-slate-500">
            Don't have an account?
          </p>

          <Link
            to="/user/signup"
            className="mt-2 inline-block cursor-pointer font-bold text-red-600 hover:text-red-700"
          >
            Create an Account
          </Link>
        </div>

        {/* BACK TO HOME */}
        <div className="mt-5 text-center">
          <Link
            to="/"
            className="cursor-pointer text-sm text-slate-500 hover:text-red-600"
          >
            ← Back to DIGITALY Homepage
          </Link>
        </div>

      </div>
    </div>
  );
}

export default UserLogin;
