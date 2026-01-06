"use client";

import {
  ADD_PRODUCT,
  ADD_TO_CART,
  DECREMENT,
  DELETE_PRODUCT,
  END_LOADING,
  GET_PRODUCTS,
  INCREMENT,
  REMOVE_FROM_CART,
  START_LOADING,
} from "../types";

export type ActionType = {
  type: string;
  payload: any;
};

export type ProductData = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand: string;
  sku: string;
  weight: number;
  dimensions: {
    width: number;
    height: number;
    depth: number;
  };
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  reviews: {
    rating: number;
    comment: string;
    date: string;
    reviewerName: string;
    reviewerEmail: string;
  }[];
  returnPolicy: string;
  minimumOrderQuantity: number;
  meta: {
    createdAt: string;
    updatedAt: string;
    barcode: string;
    qrCode: string;
  };
  images: string[];
  thumbnail: string;
};

export type cartProducts = {
  id: number;
  total: number;
};

export type dashboardState = {
  products: ProductData[];
  cartProducts: cartProducts[];
  loading: boolean;
};

const initialState: dashboardState = {
  products: [],
  cartProducts: [],
  loading: false,
};

const dashboardReducer = (state = initialState, action: ActionType) => {
  switch (action.type) {
    case START_LOADING:
      return {
        ...state,
        loading: true,
      };
    case END_LOADING:
      return {
        ...state,
        loading: false,
      };

    case GET_PRODUCTS:
      return {
        ...state,
        products: action.payload,
      };
    case DELETE_PRODUCT:
      const updatedProducts = state.products.filter(
        (item: any) => item.id !== action.payload
      );
      return {
        ...state,
        products: updatedProducts,
      };

    case ADD_PRODUCT:
      return {
        ...state,
        products: [...state.products, action.payload],
      };

    case ADD_TO_CART:
      return {
        ...state,
        cartProducts: [...state.cartProducts, action.payload],
      };

    case REMOVE_FROM_CART:
      const updatedcartProducts = state.cartProducts.filter(
        (item: any) => item.id !== action.payload
      );
      return {
        ...state,
        cartProducts: updatedcartProducts,
      };

    case INCREMENT:
      const updatedCart = state.cartProducts.map((item) => {
        if (item.id == action.payload) {
          return { ...item, total: item.total + 1 };
        } else return item;
      });
      console.log(INCREMENT, updatedCart);
      return {
        ...state,
        cartProducts: updatedCart,
      };

    case DECREMENT:
      const updateddCart = state.cartProducts.map((item) => {
        if (item.id == action.payload) {
          return { ...item, total: item.total - 1 };
        } else return item;
      });
      console.log(DECREMENT, updateddCart);
      return {
        ...state,
        cartProducts: updateddCart,
      };

    default:
      return state;
  }
};

export default dashboardReducer;
