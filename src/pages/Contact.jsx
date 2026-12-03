
import { useState } from "react";

import Header from "../components/Header";
import Footer from "../components/Footer";

import {
  FiMail,
  FiSend,
  FiCheckCircle,
  FiX,
} from "react-icons/fi";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Show custom success popup
    setShowPopup(true);

    // Reset form fields
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  const closePopup = () => {
    setShowPopup(false);
  };

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: "var(--bg-primary)",
        color: "var(--text-primary)",
      }}
    >
      <Header />

      <main className="max-w-5xl mx-auto px-5 py-16 sm:py-24">

        <p
          className="text-sm font-bold uppercase tracking-[3px] mb-4"
          style={{ color: "var(--accent-color)" }}
        >
          Get In Touch
        </p>

        <h1 className="text-4xl sm:text-6xl font-black mb-6">
          Contact Us
        </h1>

        <p
          className="leading-8 mb-10 max-w-2xl"
          style={{ color: "var(--text-secondary)" }}
        >
          Have a question, news tip, feedback or suggestion?
          Send us a message using the form below.
        </p>

        {/* CONTACT FORM */}
        <form
          onSubmit={handleSubmit}
          className="max-w-2xl rounded-xl border p-6 sm:p-8 space-y-5"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-color)",
          }}
        >
          <div>
            <label className="block text-sm font-semibold mb-2">
              Your Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-red-700"
              style={{
                backgroundColor: "var(--bg-primary)",
                color: "var(--text-primary)",
                borderColor: "var(--border-color)",
              }}
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-red-700"
              style={{
                backgroundColor: "var(--bg-primary)",
                color: "var(--text-primary)",
                borderColor: "var(--border-color)",
              }}
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Subject
            </label>

            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-red-700"
              style={{
                backgroundColor: "var(--bg-primary)",
                color: "var(--text-primary)",
                borderColor: "var(--border-color)",
              }}
              placeholder="Enter subject"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Message
            </label>

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="5"
              className="w-full border rounded-lg px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-red-700"
              style={{
                backgroundColor: "var(--bg-primary)",
                color: "var(--text-primary)",
                borderColor: "var(--border-color)",
              }}
              placeholder="Write your message..."
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-lg text-white font-bold cursor-pointer hover:opacity-90 transition"
            style={{ backgroundColor: "var(--accent-color)" }}
          >
            Send Message
            <FiSend />
          </button>
        </form>

        {/* CONTACT INFORMATION */}
        <div
          className="flex items-center gap-3 mt-8"
          style={{ color: "var(--text-secondary)" }}
        >
          <FiMail />
          <span>Contact the DIGITALY editorial team</span>
        </div>
      </main>

      <Footer />

      {/* SUCCESS POPUP */}
      {showPopup && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 px-4 py-6 backdrop-blur-sm"
          onClick={closePopup}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-popup-title"
            className="relative w-full max-w-md rounded-2xl p-7 text-center shadow-2xl animate-[popupFadeIn_0.3s_ease-out]"
            style={{
              backgroundColor: "var(--bg-card)",
              color: "var(--text-primary)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* CLOSE ICON */}
            <button
              type="button"
              onClick={closePopup}
              className="absolute right-4 top-4 rounded-full p-2 transition hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
              aria-label="Close popup"
            >
              <FiX size={20} />
            </button>

            {/* SUCCESS ICON */}
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
              <FiCheckCircle
                size={42}
                className="text-green-600"
              />
            </div>

            {/* POPUP MESSAGE */}
            <h2
              id="contact-popup-title"
              className="text-2xl font-black mb-3"
            >
              Message Submitted!
            </h2>

            <p
              className="text-sm leading-7 mb-7"
              style={{ color: "var(--text-secondary)" }}
            >
              Thank you for contacting DIGITALY! We appreciate
              your message. Our editorial team will review your
              enquiry.
            </p>

            {/* CLOSE BUTTON */}
            <button
              type="button"
              onClick={closePopup}
              className="w-full rounded-lg px-6 py-3 font-bold text-white transition hover:opacity-90 cursor-pointer"
              style={{
                backgroundColor: "var(--accent-color)",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Contact;
