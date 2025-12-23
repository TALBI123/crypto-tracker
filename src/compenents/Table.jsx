import React, { useContext} from "react";
import { currencyContext } from "./header";
import "../App.css";
import { StateKeys } from "../reducer";
import { useNavigate } from "react-router-dom";
import Loading from "./loading";
import { useGlobalTableCoins } from "../custom/customhooks";
const Table = ({ dispatch }) => {
  const [symbol, code, dataInput] = useContext(currencyContext);
  const navigate = useNavigate();
  const subData = useGlobalTableCoins(
    code,
    symbol,
    dataInput,
    dispatch,
    StateKeys
  );
  return subData?.length ? (
    <section className="max-h-screen w-full bg-slate-70 flex justify-center  pb-8">
      <table className="min-w-[70%] table-auto border border-gray-800 shadow-md rounded-lg overflow-hidden">
        <thead className="bg-slate-900 text-white ">
          <tr>
            <th className="px-6 py-3 text-sm font-semibold text-center">#</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">Coins</th>
            <th className="py-3 text-left text-sm font-semibold">Price</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">
              24H Change
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold hidden  md:table-cell">
              Market Cap
            </th>
          </tr>
        </thead>
        <tbody className="bg-slate-800 text-white  w-full">
          {subData?.map((row, index) => (
            <tr
              className="table-row hover:bg-slate-700 relative transition-colors h-[50px] cursor-pointer"
              onClick={() => navigate(`/coin/${row.id}`)}
              key={index}
            >
              <td className=" px-6 py-3 h-[50px]">{row.market_cap_rank} </td>
              <td className="px-6 py-3 h-[50px]">
                <div className="flex items-center gap-3">
                  <img
                    className="w-8 h-8 rounded-full"
                    src={row.image}
                    alt={row.id}
                  />
                  <span className="capitalize">
                    {row.id} - {row.symbol.toUpperCase()}
                  </span>
                </div>
              </td>
              <td className="text-left py-3 h-[50px]">
                {symbol}
                {row.current_price}
              </td>
              <td
                className={` ${
                  row.price_change_percentage_24h > 0
                    ? "text-green-500"
                    : "text-red-500"
                }   text-left px-6 py-3 h-[50px]`}
              >
                {row.price_change_percentage_24h > 0
                  ? "+" + row.price_change_percentage_24h.toFixed(2)
                  : row.price_change_percentage_24h.toFixed(2)}
                %
              </td>
              <td className=" px-6 py-3 text-left  hidden  md:table-cell h-[50px]">
                {symbol}
                {row.market_cap}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  ) : subData !== undefined ? (
    <div className="text-red-500 font-bold">this Data are not find</div>
  ) : (
    <Loading />
  );
};
export default Table;
