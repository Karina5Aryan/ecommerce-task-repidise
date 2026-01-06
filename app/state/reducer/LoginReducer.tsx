"use client";

import { AUTH_TOKEN } from "@/app/(pages)/utils/constants";
import { LOGIN_USER, LOGOUT_USER } from "../types";

export type ActionType = {
  type: string;
  payload: any;
};

const initialState: {
  userDetails: {};
  shippingInformation: {};
} = {
  userDetails: {},
  shippingInformation: {},
};

const loginReducer = (state = initialState, action: ActionType) => {
  switch (action.type) {
    case LOGIN_USER:
      localStorage.setItem(AUTH_TOKEN, action.payload.accessToken);
      return {
        ...state,
        userDetails: action.payload,
      };

    case LOGOUT_USER:
      return (state = initialState);

    default:
      return state;
  }
};

export default loginReducer;
