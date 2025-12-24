import { configureStore, createSlice } from "@reduxjs/toolkit";
import counterSlice from "./counter";
import privacySlice from "./privacy";

//moved to counter.js
// const counterSlice = createSlice({
//   name: "counter",
//   initialState: { counterVal: 0 },
//   reducers: {
//     increment: (state) => {
//       state.counterVal++;
//     },
//     decrement: (state) => {
//       state.counterVal--;
//     },
//     add: (state, action) => {
//       state.counterVal += Number(action.payload.num);
//     },
//     subtract: (state, action) => {
//       state.counterVal -= Number(action.payload);
//     },
//   },
// });

//moved to privacy.js
// const privacySlice = createSlice({
//   name: "privacy",
//   initialState: false,
//   reducers: {
//     privacyToggle: (state) => {
//       return (state = !state);
//     },
//   },
// });

const counterStore = configureStore({
  reducer: {
    counter: counterSlice.reducer,
    privacy: privacySlice.reducer,
  },
});

export default counterStore;

// const INITIAL_VALUE = {
//   counter: 0,
//   privacy: false,
// };

// const counterReducer = (store = INITIAL_VALUE, action) => {
//   if (action.type === "INCREMENT") {
//     return { ...store, counter: store.counter + 1 };
//   } else if (action.type === "DECREMENT") {
//     return { ...store, counter: store.counter - 1 };
//   } else if (action.type === "ADD") {
//     return { ...store, counter: store.counter + action.payload.num };
//   } else if (action.type === "SUBTRACT") {
//     return { ...store, counter: store.counter - action.payload.num };
//   } else if (action.type === "PRIVACY_TOGGLE") {
//     return { ...store, privacy: !store.privacy };
//   }

//   return store;
// };
