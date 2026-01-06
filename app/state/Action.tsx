import {
  ADD_PRODUCT,
  ADD_TO_CART,
  BUY_PRODUCT,
  DECREMENT,
  DELETE_PRODUCT,
  END_LOADING,
  GET_PRODUCTS,
  INCREMENT,
  LOGIN_USER,
  LOGOUT_USER,
  REMOVE_FROM_CART,
  START_LOADING,
} from "./types";

export const getProductsAction = (data: any) => ({
  type: GET_PRODUCTS,
  payload: data,
});

export const loadingStartAction = () => ({
  type: START_LOADING,
});

export const loadingEndAction = () => ({
  type: END_LOADING,
});

export const loginUserAction = (data: any) => ({
  type: LOGIN_USER,
  payload: data,
});

export const logoutUserAction = (data: any) => ({
  type: LOGOUT_USER,
  payload: data,
});

export const deleteProductAction = (data: any) => ({
  type: DELETE_PRODUCT,
  payload: data,
});

export const addProductAction = (data: any) => ({
  type: ADD_PRODUCT,
  payload: data,
});

export const addToCartAction = (data: any) => ({
  type: ADD_TO_CART,
  payload: data,
});

export const removefromCartAction = (data: any) => ({
  type: REMOVE_FROM_CART,
  payload: data,
});

export const incrementAction = (data: any) => ({
  type: INCREMENT,
  payload: data,
});

export const decrementAction = (data: any) => ({
  type: DECREMENT,
  payload: data,
});

export const buyButtonAction = (data: any) => ({
  type: BUY_PRODUCT,
  payload: data,
});
