import { useEffect, useMemo, useState } from "react";
export const useCoinData = (coinId, code, dispatch, statesKeys, navigate) => {
  const [coin, setCoin] = useState(null);
  useEffect(() => {
    let timeout;
    const fetchDataCoin = async () => {
      try {
        dispatch({ type: statesKeys.IS_FETCHED, payload: { value: false } });
        const resp = await fetch(
          `https://api.coingecko.com/api/v3/coins/${coinId}?vs_currency=${code}`
        );
        const json = await resp.json();
        dispatch({ type: statesKeys.IS_FETCHED, payload: { value: true } });
        setCoin(json);
      } catch (error) {
        console.error("Failed To Fetch Data");
        timeout = setTimeout(() => navigate("/"), 1000);
      }
    };
    fetchDataCoin();
    return () => clearTimeout(timeout);
  }, [coinId, code]);
  return coin;
};
export const useGlobalTableCoins = (
  code,
  symbol,
  dataInput,
  dispatch,
  statesKeys
) => {
  const [data, setData] = useState();
  useEffect(() => {
    if (!code || !symbol) return;
    const controller = new AbortController();
    const url_api = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${
      code.toLowerCase() || "usd"
    }&per_page=100`;
    const fetchData = async () => {
      try {
        dispatch({ type: statesKeys.IS_FETCHED, payload: { value: false } });
        const resp = await fetch(url_api, { signal: controller.signal });
        const json = await resp.json();
        dispatch({
          type: statesKeys.ALL_COINS_NAME,
          payload: { value: json.map((item) => item.id) },
        });
        setData(json);
        dispatch({ type: statesKeys.IS_FETCHED, payload: { value: true } });
      } catch (error) {
        if (error.name === "AbortError") {
          console.log("Fetch aborted");
        } else {
          console.error("Error fetching Data:", error);
        }
      }
    };
    fetchData();
    return () => controller.abort();
  }, [symbol]);
  const subData = useMemo(() => {
    // console.log("data", data);
    return dataInput?.length
      ? data
          ?.filter((subData) => subData.id.includes(dataInput?.trim()))
          .slice(0, 6)
      : data?.slice(0, 6);
  }, [data, dataInput]);
  return subData;
};
