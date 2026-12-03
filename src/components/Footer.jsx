
import { Link } from "react-router-dom";

import {
  FiArrowUpRight,
  FiGlobe,
  FiFacebook,
  FiInstagram,
  FiYoutube,
  FiTwitter,
  FiLinkedin,
} from "react-icons/fi";

import { useTranslation } from "react-i18next";

function Footer() {
  const { t } = useTranslation();

  const sections = [
    { key: "world", path: "/world" },
    { key: "india", path: "/india" },
    { key: "politics", path: "/politics" },
    { key: "business", path: "/business" },
    { key: "technology", path: "/technology" },
    { key: "sports", path: "/sports" },
    { key: "entertainment", path: "/entertainment" },
    { key: "science", path: "/science" },
    { key: "health", path: "/health" },
    { key: "education", path: "/education" },
    { key: "culture", path: "/culture" },
    { key: "lifestyle", path: "/lifestyle" },
    { key: "opinion", path: "/opinion" },
    { key: "inPictures", path: "/in-pictures" },
    { key: "longform", path: "/longform" },
  ];

  const paperLinks = [
    { key: "about", path: "/about" },
    { key: "contact", path: "/contact" },
    { key: "newsletter", path: "/newsletter" },
    { key: "privacy", path: "/privacy-policy" },
  ];

  const socialLinks = [
    {
      name: "Facebook",
      icon: FiFacebook,
      platform: "facebook",
    },
    {
      name: "Instagram",
      icon: FiInstagram,
      platform: "instagram",
    },
    {
      name: "YouTube",
      icon: FiYoutube,
      platform: "youtube",
    },
    {
      name: "X",
      icon: FiTwitter,
      platform: "x",
    },
    {
      name: "LinkedIn",
      icon: FiLinkedin,
      platform: "linkedin",
    },
  ];

  return (
    <footer className="bg-[#171717] text-white">

      {/* FOOTER MAIN CONTENT */}
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* BRAND INFORMATION */}
          <div className="lg:col-span-1">

            <Link to="/" className="inline-block group">
              <h2 className="text-4xl font-bold tracking-tight group-hover:text-[#e63946] transition-colors duration-300">
                DIGITALY
              </h2>
            </Link>

            <p className="text-gray-400 mt-5 leading-7 max-w-md text-sm">
              {t("footer.description")}
            </p>

            <div className="flex items-center gap-2 mt-6 text-xs font-semibold uppercase tracking-wider text-gray-500">
              <FiGlobe className="text-[#e63946]" size={16} />
              {t("footer.independent")}
            </div>

            {/* SOCIAL MEDIA ICONS */}
            <div className="mt-7">

              <h3 className="text-sm font-bold text-white mb-4">
                {t("footer.follow")}
              </h3>

              <div className="flex items-center gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <Link
                      key={social.platform}
                      to={`/social/digitaly?platform=${social.platform}`}
                      aria-label={`DIGITALY on ${social.name}`}
                      title={social.name}
                      className="w-10 h-10 flex items-center justify-center rounded-full bg-[#292929] text-gray-300 hover:bg-[#e63946] hover:text-white transition-all duration-300"
                    >
                      <Icon size={19} />
                    </Link>
                  );
                })}
              </div>

            </div>

          </div>

          {/* NEWS SECTIONS */}
          <div className="sm:col-span-1 lg:col-span-2">

            <h3 className="font-bold text-lg mb-5">
              {t("footer.sections")}
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-4">

              {sections.map((section) => (
                <Link
                  key={section.path}
                  to={section.path}
                  className="group flex items-center gap-1 text-gray-400 text-sm hover:text-white transition-colors duration-300"
                >
                  <span>{t(`nav.${section.key}`)}</span>

                  <FiArrowUpRight
                    size={13}
                    className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
                  />
                </Link>
              ))}

            </div>

          </div>

          {/* THE PAPER */}
          <div>

            <h3 className="font-bold text-lg mb-5">
              {t("footer.paper")}
            </h3>

            <div className="flex flex-col gap-4 text-gray-400 text-sm">

              {paperLinks.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="group flex items-center gap-1 w-fit hover:text-white transition-colors duration-300"
                >
                  {t(`footer.${item.key}`)}

                  <FiArrowUpRight
                    size={13}
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </Link>
              ))}

            </div>

          </div>

        </div>

      </div>

      {/* COPYRIGHT SECTION */}
      <div className="border-t border-gray-700">

        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 py-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-400">

          <p>
            © {new Date().getFullYear()} DIGITALY.{" "}
            {t("footer.copyright")}
          </p>

          <p className="text-center">
            {t("footer.trustedReporting")}
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
