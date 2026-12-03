
import Header from "../components/Header";
import Footer from "../components/Footer";

function PrivacyPolicy() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--bg-primary)", color: "var(--text-primary)" }}>
      <Header />

      <main className="max-w-5xl mx-auto px-5 py-16 sm:py-24">

        <p className="text-sm font-bold uppercase tracking-[3px] mb-4" style={{ color: "var(--accent-color)" }}>
          DIGITALY Policies
        </p>

        <h1 className="text-4xl sm:text-6xl font-black mb-6">
          Privacy Policy
        </h1>

        <p className="text-sm mb-10" style={{ color: "var(--text-muted)" }}>
          Last Updated: November 2026
        </p>

        <div className="space-y-8 leading-8" style={{ color: "var(--text-secondary)" }}>

          <section>
            <h2 className="text-2xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>
              1. Introduction
            </h2>
            <p>
              DIGITALY respects the privacy of its readers and
              visitors. This policy explains how information
              may be collected, used and protected when you
              visit our website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>
              2. Information We Collect
            </h2>
            <p>
              We may collect information that you voluntarily
              provide, such as your name and email address
              when contacting us or subscribing to our newsletter.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>
              3. How We Use Information
            </h2>
            <p>
              Information may be used to respond to enquiries,
              provide newsletter updates, improve website
              performance and maintain website security.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>
              4. Cookies
            </h2>
            <p>
              Our website may use cookies or similar
              technologies to support website functionality
              and understand how visitors use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>
              5. Information Security
            </h2>
            <p>
              We take reasonable measures to protect
              information handled through our website.
              However, no internet transmission or storage
              system can be guaranteed completely secure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>
              6. Policy Updates
            </h2>
            <p>
              This policy may be updated when our website
              practices or requirements change. Updates
              will be published on this page.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>
              7. Contact Us
            </h2>
            <p>
              If you have questions about this Privacy Policy,
              please visit our Contact Us page.
            </p>
          </section>

        </div>

      </main>

      <Footer />
    </div>
  );
}

export default PrivacyPolicy;
