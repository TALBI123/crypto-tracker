import { motion } from "motion/react";
import { Link } from "react-router-dom";
const Footer = ({ isFetched }) => {
  return isFetched ? (
    <footer className="w-full  bg-neutral-900 text-gray-300 px-6 flex justify-between md:h-16  py-10 relative  border-t border-gray-700 ">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row w-full justify-between items-center gap-4 md:gap-3">
        {/* Left: Logo / Brand */}
        <motion.div
          initial={{
            x: "100%",
            opacity:0
          }}
          animate={{
            x:0,
            opacity:1
          }}
          className="text-xl font-bold text-white"
        >
          Crypto<span className="text-indigo-400"> Tracker</span>
        </motion.div>

        {/* Center: Navigation Links */}
        <ul className="flex flex-wrap justify-center gap-6 text-sm">
          <li>
            <Link to="/" className="hover:text-white transition">
              Home
            </Link>
          </li>
          <li>
            <Link to="/Features" className="hover:text-white transition">
              Features
            </Link>
          </li>
          <li>
            <Link to="/Pricing" className="hover:text-white transition">
              Pricing
            </Link>
          </li>
          <li>
            <Link to="/Blog" className="hover:text-white transition">
              Blog
            </Link>
          </li>
        </ul>

        {/* Right: Socials or Info */}
        <div className="text-xs text-gray-400 text-center md:text-right">
          © {new Date().getFullYear()} CryptoFlow. All rights reserved.
        </div>
      </div>
    </footer>
  ) : null;
};

export default Footer;
