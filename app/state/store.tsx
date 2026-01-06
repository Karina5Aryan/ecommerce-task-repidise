// src/store.js
import { createStore, applyMiddleware } from "redux";
import { thunk } from "redux-thunk"; // Example middleware for async actions
import rootReducer from "./reducer/Root";

const initialState = {};

const middleware = [thunk];

const store = createStore(
  rootReducer,
  initialState,
  applyMiddleware(...middleware)
);

export default store;
