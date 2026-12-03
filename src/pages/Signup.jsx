
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";

import { registerUser } from "../services/userSignupService";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
      general: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    const name = formData.name.trim();
    const email = formData.email.trim();
    const password = formData.password;
    const confirmPassword = formData.confirmPassword;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) {
      newErrors.name = "Please enter your full name.";
    } else if (name.length < 3) {
      newErrors.name = "Name must contain at least 3 characters.";
    }

    if (!email) {
      newErrors.email = "Please enter your email address.";
    } else if (!emailPattern.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
      newErrors.password = "Please enter a password.";
    } else if (password.length < 8) {
      newErrors.password = "Password must contain at least 8 characters.";
    } else if (!/[A-Z]/.test(password)) {
      newErrors.password =
        "Password must contain at least one uppercase letter.";
    } else if (!/[a-z]/.test(password)) {
      newErrors.password =
        "Password must contain at least one lowercase letter.";
    } else if (!/[0-9]/.test(password)) {
      newErrors.password = "Password must contain at least one number.";
    } else if (!/[^A-Za-z0-9]/.test(password)) {
      newErrors.password =
        "Password must contain at least one special character.";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    if (!acceptTerms) {
      newErrors.terms = "Please accept the terms and conditions.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage("");

    if (!validateForm()) return;

    try {
      setLoading(true);

      await registerUser({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      setSuccessMessage(
        "Account created successfully! Redirecting to login..."
      );

      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      setShowPassword(false);
      setShowConfirmPassword(false);
      setAcceptTerms(false);
      setErrors({});

      setTimeout(() => {
        navigate("/user/login", { replace: true });
      }, 1800);
    } catch (error) {
      setErrors({
        general: error.message || "Registration failed. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-11 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-red-500 focus:ring-2 focus:ring-red-100";

  const labelClass =
    "mb-1 block text-sm font-semibold text-slate-700";

  return (
    <div className="flex min-h-screen w-full items-center justify-center overflow-y-auto bg-slate-100 px-4 py-6">
      <div className="w-full max-w-md rounded-2xl bg-white px-6 py-5 shadow-xl sm:px-9">
        {/* Heading */}
        <div className="mb-4 text-center">
          <Link
            to="/"
            className="cursor-pointer text-2xl font-extrabold tracking-wide text-slate-900"
          >
            DIGITALY<span className="text-red-600">.</span>
          </Link>

          <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-red-600">
            Create your account
          </p>

          <h2 className="mt-1 text-2xl font-bold text-slate-900">
            Sign Up
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Enter your details to create your DIGITALY account.
          </p>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="mb-3 flex items-start gap-2 rounded-lg border border-green-200 bg-green-50 p-2 text-xs text-green-700">
            <FiCheckCircle className="mt-0.5 shrink-0" size={16} />
            <p>{successMessage}</p>
          </div>
        )}

        {/* General Error */}
        {errors.general && (
          <div className="mb-3 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-2 text-xs text-red-600">
            <FiAlertCircle className="mt-0.5 shrink-0" size={16} />
            <p>{errors.general}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-2.5">
          {/* Full Name */}
          <div>
            <label className={labelClass}>Full Name</label>

            <div className="relative">
              <FiUser
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={17}
              />

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className={inputClass}
                autoComplete="name"
              />
            </div>

            {errors.name && (
              <p className="mt-0.5 text-right text-xs text-red-600">
                {errors.name}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className={labelClass}>Email Address</label>

            <div className="relative">
              <FiMail
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={17}
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                className={inputClass}
                autoComplete="email"
              />
            </div>

            {errors.email && (
              <p className="mt-0.5 text-right text-xs text-red-600">
                {errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className={labelClass}>Password</label>

            <div className="relative">
              <FiLock
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={17}
              />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
                className={inputClass}
                autoComplete="new-password"
              />

              <button
                type="button"
                onClick={() => setShowPassword((previous) => !previous)}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-slate-700"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <FiEye size={17} />
                ) : (
                  <FiEyeOff size={17} />
                )}
              </button>
            </div>

            <p className="mt-1 text-[10px] leading-3 text-slate-400">
              Minimum 8 characters, including uppercase, lowercase, number
              and special character.
            </p>

            {errors.password && (
              <p className="mt-0.5 text-right text-xs text-red-600">
                {errors.password}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className={labelClass}>Confirm Password</label>

            <div className="relative">
              <FiLock
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={17}
              />

              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your password"
                className={inputClass}
                autoComplete="new-password"
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword((previous) => !previous)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-slate-700"
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
              >
                {showConfirmPassword ? (
                  <FiEye size={17} />
                ) : (
                  <FiEyeOff size={17} />
                )}
              </button>
            </div>

            {errors.confirmPassword && (
              <p className="mt-0.5 text-right text-xs text-red-600">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          {/* Terms and Conditions */}
          <div>
            <label className="flex cursor-pointer items-start gap-2 text-xs text-slate-600">
              <input
                type="checkbox"
                checked={acceptTerms}
                onChange={(e) => {
                  setAcceptTerms(e.target.checked);
                  setErrors((previous) => ({
                    ...previous,
                    terms: "",
                  }));
                }}
                className="mt-0.5 h-4 w-4 accent-red-600"
              />

              <span>
                I agree to the{" "}
                <Link
                  to="/terms"
                  className="cursor-pointer font-semibold text-red-600 hover:underline"
                >
                  Terms and Conditions
                </Link>{" "}
                and Privacy Policy.
              </span>
            </label>

            {errors.terms && (
              <p className="mt-0.5 text-right text-xs text-red-600">
                {errors.terms}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading || Boolean(successMessage)}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              "Creating Account..."
            ) : (
              <>
                Create Account
                <FiArrowRight size={17} />
              </>
            )}
          </button>
        </form>

        {/* Login Link */}
        <p className="mt-3 text-center text-xs text-slate-600">
          Already have an account?{" "}
          <Link
            to="/user/login"
            className="cursor-pointer font-bold text-red-600 hover:text-red-700 hover:underline"
          >
            Login
          </Link>
        </p>

        <p className="mt-2 text-center text-[10px] text-slate-400">
          © {new Date().getFullYear()} DIGITALY. All rights reserved.
        </p>
      </div>
    </div>
  );
}

export default Signup;
