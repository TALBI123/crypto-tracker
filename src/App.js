import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header, { currencyContext } from "./compenents/header.jsx";
import Features from "./compenents/features.jsx";
import Footer from "./compenents/footer.jsx";
import { createContext, useReducer, useState } from "react";
import { reducer } from "./reducer.jsx";
import Home from "./compenents/home.jsx";
import Blog from "./compenents/blog.jsx";
import Pricing from "./compenents/pricing.jsx";
import Coin from "./compenents/coin.jsx";
const intailState = {
  dataInputInSubmit: "",
  allCoinsName: [],
  coinsNameAfterSearching: [],
  isFetched:false
};
export const storeContext = createContext();
function App() {
  const [currencySymbol, setCurrencySymbol] = useState({
    symbol: "$",
    code: "USD",
  });
  const [states, dispatch] = useReducer(reducer, intailState);
  return (
    <div className="App absolute top-0 z-[-2] bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))] w-full overflow-x-hidden">
      {
        <>
          <storeContext.Provider value={[states, dispatch]}>
            <currencyContext.Provider
              value={[
                currencySymbol.symbol,
                currencySymbol.code,
                states.dataInputInSubmit,
              ]}
            >
              <BrowserRouter>
                <Header setCurrencySymbol={setCurrencySymbol} />
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/Features" element={<Features />} />
                  <Route path="/Pricing" element={<Pricing/>} />
                  <Route path="/Blog" element={<Blog/>} />
                  <Route path="/Coin/:coinId" element={<Coin/>} />
                </Routes>
                <Footer isFetched={states.isFetched} />
              </BrowserRouter>
            </currencyContext.Provider>
          </storeContext.Provider>
        </>
      }
    </div>
  );
}
export default App;