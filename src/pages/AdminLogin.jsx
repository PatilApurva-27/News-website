
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { adminLogin } from "../services/adminAuth";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    try {
      adminLogin(email, password);
      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      setError(err.message || "Login failed.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8"
      >
        <h1 className="text-3xl font-bold text-slate-900 text-center">
          DIGITALY Admin
        </h1>

        <p className="text-slate-500 text-center mt-2 mb-8">
          Sign in to manage news and editorial workflow
        </p>

        {error && (
          <div className="mb-4 rounded-lg bg-red-50 text-red-700 p-3 text-sm">
            {error}
          </div>
        )}

        <label className="block text-sm font-semibold mb-2">Email</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter admin email"
          className="w-full border rounded-lg px-4 py-3 mb-5 outline-none focus:ring-2 focus:ring-red-500"
        />

        <label className="block text-sm font-semibold mb-2">Password</label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          className="w-full border rounded-lg px-4 py-3 mb-6 outline-none focus:ring-2 focus:ring-red-500"
        />

        <button
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg py-3"
        >
          Login
        </button>

        <div className="text-center mt-6">
          <Link to="/" className="text-sm text-slate-600 hover:text-red-600">
            Back to website
          </Link>
        </div>
      </form>
    </div>
  );
}

export default AdminLogin;
