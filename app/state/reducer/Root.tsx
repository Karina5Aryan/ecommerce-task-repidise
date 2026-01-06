'use client';

import { combineReducers } from "redux";
import dashboardReducer from "./DashboardReducer";
import loginReducer from "./LoginReducer";

const rootReducer = combineReducers({
  dashboardReducer: dashboardReducer,
  loginReducer: loginReducer,
});

export default rootReducer;
