import { useContext, useEffect, useRef } from "react";
import "../App.css";
import Table from "./Table";
import { StateKeys } from "../reducer";
import { storeContext } from "../App";
import { motion } from "motion/react";
const Home = () => {
  const [states, dispatch] = useContext(storeContext);
  const inputField = useRef(null);
  useEffect(() => {
    inputField.current.focus();
  }, []);
  const inputHandler = ({ target }) => {
    const { value } = target;
    dispatch({ type: StateKeys.COINS_AFTER_SEARCH, payload: { value } });
    console.log(states);
  };
  const searchHandler = (event) => {
    event.preventDefault();
    dispatch({
      type: StateKeys.DATA_INPUT_SUBMIT,
      payload: { value: inputField.current.value },
    });
  };
  const varaints = {
    initial: {
      y: "100%",
      opacity: 0,
    },
    animate: {
      y: 0,
      x: 0,
      scale: 1,
      opacity: 1,
    },
  };
  return (
    <>
      <section className="h-[80vh] center flex-col gap-7">
        <h1 className="text-6xl font-bold leading-tight">
          <motion.span
            className="inline-block"
            variants={varaints}
            initial={{
              y: "-50%",
              opacity: 0,
              scale: 0,
            }}
            animate="animate"
            transition={{ duration: 1, delay: 0.4 }}
          >
            Largest
          </motion.span>
          <br />
          <motion.div
            variants={varaints}
            initial={{
              y: "-100%",
              opacity: 0,
            }}
            animate="animate"
            transition={{ duration: 2 }}
          >
            Crypto <span className="text-blue-400"> Tracker </span>
          </motion.div>
        </h1>
        <motion.p
          className="text-sm"
          variants={varaints}
          initial={{
            y: "-100%",
            opacity: 0,
          }}
          animate="animate"
          transition={{ duration: 2 }}
        >
          Welcome to the world largest cryptocurrency marketplace <br /> Sign up
          explore more about cryptos.
        </motion.p>
        <motion.form
          variants={varaints}
          initial={{
            y: "-100%",
            opacity: 0,
          }}
          animate="animate"
          transition={{ duration: 2 }}
          className="w-96 bg-white center gap-2 py-2 rounded-md drop-shadow-lg "
          onSubmit={searchHandler}
        >
          <input
            type="text"
            placeholder="Search crypto.."
            className="w-[65%] p-2 outline-none text-black font-mono text-xs text-b"
            onChange={inputHandler}
            ref={inputField}
            list="coin"
          />
          <button className="center h-8 w-[30%] rounded-md bg-blue-500 drop-shadow-xl">
            Search
          </button>
          <datalist id="coin" className="w-80 h-10 bg-slate-600">
            {states?.coinsNameAfterSearching?.map((coinName, key) => (
              <option key={key} className="bg-red-700">
                {coinName}
              </option>
            ))}
          </datalist>
        </motion.form>
      </section>
      <Table dispatch={dispatch} />
    </>
  );
};
export default Home;
