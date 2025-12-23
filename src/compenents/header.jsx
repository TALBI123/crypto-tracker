import { createContext } from "react";
import logo from "../assets/logo.png";
import upRight from "../assets/up-right.png";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
export const currencyContext = createContext();
export default function Header({ setCurrencySymbol }) {
  const currencies = [
    { symbol: "$", code: "USD" },
    { symbol: "€", code: "EUR" },
    { symbol: "£", code: "GBP" },
    { symbol: "₹", code: "INR" },
    // add more as needed...
  ];
  const varaints = {
    initial: {
      y: "100%",
      opacity: 0,
    },
    animate: {
      y: 0,
      x: 0,
      opacity: 1,
    },
    trans: {
      duration: 3,
    },
  };
  const sectionNav = [
    { target: "", name: "Home" },
    { target: "Features", name: "Features" },
    { target: "Pricing", name: "Pricing" },
    { target: "Blog", name: "Blog" },
  ];
  const currencyHandler = ({ target }) => {
    const { value: symbol } = target;
    if (currencies.some((currency) => currency.symbol === symbol))
      setCurrencySymbol({
        symbol,
        code: currencies.find((currency) => currency.symbol === symbol).code,
      });
    else console.log("Invalid Currency code ");
  };
  return (
    <motion.section className="flex h-[60px]  w-full p-5 justify-around align-middle absolute top-0">
      <Link to={`/`}>
        <motion.div
          className="  flex center"
          variants={varaints}
          initial={{
            x: "-100%",
            opacity: 0,
          }}
          animate="animate"
          transition={{
            duration: 2,
          }}
        >
          <img src={logo} alt="" className="w-7" />
          <span className="font-bold">Crypto</span>
          <span className="text-indigo-400 font-bold ml-1">Tracker</span>
        </motion.div>
      </Link>
      <ul className="hidden md:flex   w-[35%] justify-around text-base align-middle  ">
        {sectionNav.map((section, key) => (
          <Link to={`/${section.target}`} key={key}>
            <motion.li
              variants={varaints}
              initial={{
                y: "-200%",
              }}
              animate="animate"
              transition={{
                duration: 0.3 * (key + 1),
              }}
            >
              {section.name}
            </motion.li>
          </Link>
        ))}
      </ul>
      <motion.div
        className="center gap-4 "
        initial={{
          x: "100%",
          opacity: 0,
        }}
        variants={varaints}
        animate="animate"
        transition={{
          duration: 2,
        }}
      >
        <select
          className="text-cyan-50 px-2 bg-transparent border-gray-50 font-mono w-16 h-7 border-solid border-2 rounded-md text-sm"
          onChange={currencyHandler}
        >
          {currencies.map((currency, key) => (
            <option
              value={currency.symbol}
              key={key}
              className="bg-slate-800 hover:bg-slate-700"
            >
              {currency.code}
            </option>
          ))}
        </select>
        <div className="bg-white h-7 text-slate-900 font-mono center  px-6 gap-2 rounded-lg text-sm cursor-pointer">
          Sign up <img src={upRight} className="w-4 mt-[1px]" alt="" />
        </div>
      </motion.div>
    </motion.section>
  );
}
