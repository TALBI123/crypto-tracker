export const StateKeys = {
  DATA_INPUT_SUBMIT: "dataInputInSubmit",
  ALL_COINS_NAME: "allCoinsName",
  COINS_AFTER_SEARCH: "coinsNameAfterSearching",
  IS_FETCHED: "isFetched",
};
export const reducer = (state, action) => {
  // console.log(state, action);
  const {
    type,
    payload: { value },
  } = action;
  // const value =  action?.payload?.value;
  // eslint-disable-next-line default-case
  switch (type) {
    case StateKeys.DATA_INPUT_SUBMIT:
      return { ...state, [type]: value };
    case StateKeys.ALL_COINS_NAME:
      return { ...state, [type]: value };
    case StateKeys.COINS_AFTER_SEARCH:
      // console.log(
      //   "im her bro in searching : ",
      //   state[value],
      //   [...state[StateKeys.ALL_COINS_NAME]]
      //     .filter((item) => item.includes(value))
      //     .slice(0, 20)
      // );
      console.log( [...state[StateKeys.ALL_COINS_NAME]]
        .filter((item) => item.includes(value))
        .slice(0, 20)
    ,"type")
      return {
        ...state,
        [type]: [...state[StateKeys.ALL_COINS_NAME]]
          .filter((item) => item.includes(value))
          .slice(0, 20),
      };
    case StateKeys.IS_FETCHED:
      return { ...state, [type]: !state[type] };
  }
};
