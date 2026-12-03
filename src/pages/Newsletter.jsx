
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

function Newsletter() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    setMessage(
      "Newsletter form submitted. Connect a backend to save subscriptions."
    );

    setEmail("");
  };

  return (
    <section
      className="relative w-full min-h-screen my-0 py-16 px-5 transition-colors duration-300"
      style={{
        backgroundColor: "var(--bg-primary)",
        color: "var(--text-primary)",
      }}
    >
      {/* Back to Home Button */}
      <div className="absolute top-6 left-5 sm:top-8 sm:left-8">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border font-semibold text-sm transition-all duration-300 hover:opacity-80 hover:-translate-x-1 cursor-pointer"
          style={{
            color: "var(--text-primary)",
            borderColor: "var(--border-color)",
            backgroundColor: "var(--bg-card)",
          }}
        >
          <FiArrowLeft size={18} />
          Back to Home
        </button>
      </div>

      {/* Newsletter Content */}
      <div className="max-w-4xl mx-auto text-center pt-16 sm:pt-20">

        <p
          className="text-xs uppercase tracking-[3px] font-bold"
          style={{ color: "var(--accent-color)" }}
        >
          The Morning Briefing
        </p>

        <h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold mt-5 leading-tight transition-colors duration-300"
          style={{ color: "var(--text-primary)" }}
        >
          The day, before it starts.
          <br />
          In one email.
        </h2>

        <p
          className="mt-5 leading-7 text-sm sm:text-base"
          style={{ color: "var(--text-secondary)" }}
        >
          Get the important stories, latest updates and
          business news directly in your inbox.
        </p>

        {/* Newsletter Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-3 mt-9 max-w-2xl mx-auto"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setMessage("");
            }}
            placeholder="Enter your email address"
            required
            className="flex-1 min-w-0 px-5 py-4 rounded-sm border outline-none transition-colors duration-300 focus:ring-2"
            style={{
              backgroundColor: "var(--input-bg)",
              color: "var(--input-text)",
              borderColor: "var(--input-border)",
              "--tw-ring-color": "var(--accent-color)",
            }}
          />

          <button
            type="submit"
            className="px-8 py-4 font-bold text-white rounded-sm transition-colors duration-300 hover:opacity-90 cursor-pointer"
            style={{
              backgroundColor: "var(--accent-color)",
            }}
          >
            Subscribe Free
          </button>
        </form>

        {/* Form Message */}
        {message && (
          <p
            className="text-sm mt-4"
            style={{ color: "var(--text-secondary)" }}
          >
            {message}
          </p>
        )}

        <p
          className="text-xs mt-6"
          style={{ color: "var(--text-muted)" }}
        >
          No spam. Unsubscribe anytime.
        </p>

      </div>
    </section>
  );
}

export default Newsletter;
