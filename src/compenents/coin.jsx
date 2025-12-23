import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Loading from "./loading";
import { currencyContext } from "./header";
import { storeContext } from "../App";
import { StateKeys } from "../reducer";
import { useCoinData } from "../custom/customhooks";
const Coin = () => {
  const [symbol, code] = useContext(currencyContext);
  const [, dispatch] = useContext(storeContext);
  const { coinId } = useParams();
  const navigate = useNavigate();
  const convertNumberToCompact = (value) => {
    const units = ["", "K", "M", "B", "T", "Q"];
    const base = 1000;
    if (value < base) return value;
    const exponent = Math.floor(Math.log10(value) / 3);
    const scaledValue = value / base ** exponent;
    return scaledValue.toFixed(2) + units[exponent];
  };
  const coin = useCoinData(coinId,code,dispatch,StateKeys,navigate);
  if (!coin) {
    return (
      <div className="h-[81vh] flex justify-center items-center">
        <Loading />
      </div>
    );
  }
  const {
    image,
    name,
    symbol: coinSymbol,
    market_cap_rank,
    market_data,
    description,
  } = coin;
  const { price_change_percentage_24h: priceChange } = market_data;
  const market_cup = market_data.market_cap[code.toLowerCase()].toFixed(2);
  const total_volume = market_data.total_volume[code.toLowerCase()].toFixed(2);
  const VMCR = (total_volume / market_cup).toFixed(4);
  return (
    <div className="w-full py-2 px-3 flex flex-col-reverse  lg:flex-row gap-4 mt-20 md:mt-14 h-auto">
      {/* Left Card */}
      <div className="lg:w-4/12 bg-slate-800 rounded-lg p-4 flex flex-col items-start gap-4">
        <div className="w-full hidden lg:block">
          <CurrencyElement
            image={image}
            name={name}
            coinSymbol={coinSymbol}
            market_cap_rank={market_cap_rank}
            current_price={market_data.current_price[
              code.toLowerCase()
            ].toFixed(2)}
            priceChange={priceChange}
          >
            <h2 className="font-bold text-left">{name} statistics </h2>
          </CurrencyElement>
        </div>

        <div className=" h-[68%] w-full  grid grid-cols-2 grid-rows-4 gap-1">
          <div className="bg-slate-500 rounded-md h-14 center flex-col">
            <span className="text-gray-300 text-xs lilita">Market cap</span>
            <span className="">{convertNumberToCompact(market_cup)}</span>
          </div>
          <div className="bg-slate-500 rounded-md h-14 center flex-col">
            <span className="text-gray-300 text-xs font-bold">
              Volume (24h)
            </span>
            <span className="text-white">
              {convertNumberToCompact(total_volume)}
            </span>
          </div>
          <div className="bg-slate-500 rounded-md h-14 center flex-col">
            <span className="text-gray-300 text-xs font-bold">FDV</span>
            <span className="text-white">
              {convertNumberToCompact(market_data.total_supply)}
            </span>
          </div>
          <div className="bg-slate-500 rounded-md h-14 center flex-col">
            <span className="text-gray-300 text-xs font-bold">
              Vol/Mkt Cap (24h)
            </span>
            <span className="text-white">{VMCR}%</span>
          </div>
          <div className="bg-slate-500 rounded-md h-14 center flex-col">
            <span className="text-gray-300 text-xs font-bold"></span>
            <span className="text-white">
              {convertNumberToCompact(market_data.total_supply)}
            </span>
          </div>
          <div className="bg-slate-500 rounded-md h-14 center flex-col">
            <span className="text-gray-300 text-xs font-bold"></span>
            <span className="text-white">
              {convertNumberToCompact(market_data.max_supply)}
            </span>
          </div>
          <div className="bg-slate-500 rounded-md center flex-col col-span-full">
            <span className="text-gray-300 text-xs font-bold">
              Circulating supply
            </span>
            <span className="text-white font-bold">
              {convertNumberToCompact(market_data.circulating_supply)} {code}
            </span>
          </div>
        </div>
        <div className="h-44 md:h-24  w-full bg-slate-600 grid grid-rows-4">
          <div className="flex justify-between align-middle">
            <span className="lilita text-sm">Website </span>
            <div className="w-[75%] bg-red-500 flex justify-evenly"></div>
          </div>
          <div className="flex justify-between align-middle">
            <span className="lilita text-sm">Socials </span>
            <div className="flex justify-evenly">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
          <div className="flex justify-between align-middle">
            <span className="lilita text-sm flex justify-evenly">Rating </span>
            <div className="flex justify-evenly">
              <span></span>
            </div>
          </div>
          <div className="flex justify-between align-middle">
            <span className="lilita text-sm flex justify-evenly">
              Explorers{" "}
            </span>
            <div className="flex justify-evenly"></div>
          </div>
        </div>
      </div>
      {/* Right Description */}
      {description?.en && (
        <div className="lg:w-10/12 h-[50vh] lg:h-auto  bg-slate-800 text-white p-4 rounded-lg ">
          <h1 className="text-2xl font-bold mb-3">Description</h1>
        </div>
      )}{" "}
      <div className="w-full lg:hidden flex flex-col gap-2  px-3">
        <CurrencyElement
          image={image}
          name={name}
          coinSymbol={coinSymbol}
          market_cap_rank={market_cap_rank}
          current_price={market_data.current_price[code.toLowerCase()].toFixed(
            2
          )}
          priceChange={priceChange}
        />
        <h2 className="font-bold text-left">
          {name} to {code} Chart{" "}
        </h2>
      </div>
    </div>
  );
};
export default Coin;
const CurrencyElement = ({
  image,
  name,
  coinSymbol,
  market_cap_rank,
  current_price,
  priceChange,
  children,
}) => {
  const [symbol] = useContext(currencyContext);
  return (
    <>
      <div className="w-full flex items-center gap-1 bg-slate-40 rounded-lg">
        <img
          src={image.large}
          alt={name}
          className="w-12 h-12 object-contain"
        />
        <div className="">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold">{name}</h2>
            <span className="text-sm font-medium text-gray-600 uppercase">
              {coinSymbol}
            </span>
            <span className="bg-slate-600 rounded-full px-2 py-1 text-xs font-bold text-gray-300">
              #{market_cap_rank}
            </span>
          </div>
        </div>
      </div>
      {children ?? null}
      <div className="text-white w-full text-lg flex  items-center">
        <span className="text-3xl lg:text-4xl md:text-3xl lilita">
          {symbol}
          {current_price}
        </span>
        <span
          className={`ml-3 text-sm font-bold ${
            priceChange > 0 ? "text-green-400" : "text-red-400 lilita"
          }`}
        >
          {priceChange > 0
            ? `+${priceChange.toFixed(2)}`
            : priceChange.toFixed(2)}
          % (1d)
        </span>
      </div>
    </>
  );
};