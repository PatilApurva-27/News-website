
import Header from "../components/Header";
import Footer from "../components/Footer";

function About() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--bg-primary)", color: "var(--text-primary)" }}>
      <Header />

      <main className="max-w-5xl mx-auto px-5 py-16 sm:py-24">

        <p className="text-sm font-bold uppercase tracking-[3px] mb-4" style={{ color: "var(--accent-color)" }}>
          About Us
        </p>

        <h1 className="text-4xl sm:text-6xl font-black mb-8">
          About DIGITALY
        </h1>

        <p className="text-lg leading-8 mb-6" style={{ color: "var(--text-secondary)" }}>
          DIGITALY is an independent digital news platform
          dedicated to delivering news, information and
          perspectives from around the world.
        </p>

        <p className="leading-8 mb-6" style={{ color: "var(--text-secondary)" }}>
          We cover important developments across world news,
          India, politics, business, technology, sports,
          entertainment, science, health, education and culture.
        </p>

        <p className="leading-8" style={{ color: "var(--text-secondary)" }}>
          Our goal is to keep readers informed through
          accessible reporting, meaningful stories and
          diverse perspectives.
        </p>

      </main>

      <Footer />
    </div>
  );
}

export default About;
