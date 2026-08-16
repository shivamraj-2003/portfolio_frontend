import React from "react";
import { Link } from "react-scroll";
import {
  FaDiscord,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaArrowUp,
} from "react-icons/fa";

const socials = [
  { icon: <FaGithub />, link: "https://github.com/rajshivam-2003" },
  {
    icon: <FaLinkedin />,
    link: "https://www.linkedin.com/in/shivam-raj-b8a680230/",
  },
  { icon: <FaTwitter />, link: "https://twitter.com/ShivamRaj_2003" },
  { icon: <FaDiscord />, link: "https://discord.com/users/shivamraj09041" },
];

const navLinks = [
  { label: "Home", to: "home" },
  { label: "About", to: "about" },
  { label: "Projects", to: "project" },
  { label: "Skills", to: "skills" },
  { label: "Experience", to: "experience" },
  { label: "Certificates", to: "certificates" },
  { label: "Contact", to: "contact" },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gray-950 text-gray-300 pt-16 pb-8 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-40 overflow-hidden">
      {/* Accent glow */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-orange-600/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-black bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent mb-3">
            Shivam Raj
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
            Full-stack developer building scalable, production-ready web
            applications with React, Next.js, and FastAPI.
          </p>
          <div className="flex gap-3 mt-6">
            {socials.map((social, idx) => (
              <a
                key={idx}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg flex justify-center items-center bg-white/5 hover:bg-orange-600 border border-white/10 transition-all duration-300"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">
            Quick Links
          </h3>
          <ul className="grid grid-cols-2 gap-3 text-sm">
            {navLinks.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  smooth
                  duration={500}
                  offset={-80}
                  className="cursor-pointer hover:text-orange-400 transition-colors duration-300"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">
            Get In Touch
          </h3>
          <a
            href="mailto:rajshivam05012003@gmail.com"
            className="text-sm text-gray-400 hover:text-orange-400 transition-colors duration-300 block mb-3"
          >
            rajshivam05012003@gmail.com
          </a>
          <Link
            to="contact"
            smooth
            duration={500}
            offset={-80}
            className="inline-block mt-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-orange-600 to-red-600 rounded-full shadow-lg shadow-orange-600/20 hover:shadow-orange-600/40 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            Let's Talk
          </Link>
        </div>
      </div>

      <div className="relative max-w-6xl mx-auto border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-xs text-gray-500">
          © {currentYear} Shivam Raj. All Rights Reserved.
        </p>

        <Link
          to="home"
          smooth
          duration={500}
          className="w-10 h-10 rounded-full flex justify-center items-center bg-white/5 hover:bg-orange-600 border border-white/10 transition-all duration-300 cursor-pointer"
          aria-label="Back to top"
        >
          <FaArrowUp size={14} />
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
