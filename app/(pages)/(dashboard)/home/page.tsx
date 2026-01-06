"use client";

import { useEffect, useState } from "react";
import Header from "../../components/Header";
import { useDispatch, useSelector } from "react-redux";
import { getAPI } from "../../utils/api";
import {
  cartProducts,
  dashboardState,
  ProductData,
} from "@/app/state/reducer/DashboardReducer";
import {
  addToCartAction,
  decrementAction,
  getProductsAction,
  incrementAction,
  loadingEndAction,
  loadingStartAction,
  removefromCartAction,
} from "@/app/state/Action";
import Image from "next/image";
import deleteIcon from "@/public/assets/images/deleteIcon.svg";
import searchIcon from "@/public/assets/images/searchIcon.svg";
import Link from "next/link";

function Home() {
  const dispatch = useDispatch();
  const datas: any = useSelector((state) => state);
  const dashboardData: dashboardState = datas.dashboardReducer;
  console.log("STATE", dashboardData);

  const [filterProducts, setFilterProducts] = useState<ProductData[]>(
    dashboardData.products
  );
  const [search, setSearch] = useState("");

  const getData = async () => {
    try {
      dispatch(loadingStartAction());
      const res = await getAPI("https://dummyjson.com/products");
      dispatch(getProductsAction(res.products));
      dispatch(loadingEndAction());
    } catch (error) {
      console.log(error);
      dispatch(loadingEndAction());
    }
  };

  const addToCart = (data: ProductData) => {
    dispatch(addToCartAction({ id: data.id, total: 1 }));
  };

  const incrementCall = (data: cartProducts) => {
    dispatch(incrementAction(data.id));
  };

  const decrementCall = (data: cartProducts) => {
    if (data.total == 1) {
      dispatch(removefromCartAction(data.id));
    } else {
      dispatch(decrementAction(data.id));
    }
  };

  const filterData = () => {
    if (search.trim().length > 0) {
      const filterData = filterProducts.filter((item) =>
        search.includes(item.title)
      );
      setFilterProducts(filterData);
    } else {
      setFilterProducts(dashboardData.products);
    }
  };

  useEffect(() => {
    getData();
  }, []);
  return (
    <>
      <Header />
      <div className="mx-auto container bg-[#F9FAFB]">
        <div className="flex items-center justify-between py-10 px-12">
          <div className="">
            <p className="text-2xl">Products</p>
            <p>Manage your product inventory</p>
          </div>
          <button className="bg-[#155DFC] rounded-xl px-8 py-3 text-white">
            + Add Product
          </button>
        </div>
        <div className="bg-white py-10 px-12 mx-12">
          <p>Search Products</p>
          <div className="flex items-center justify-between py-10 px-12 gap-4">
            <div className="flex items-center gap-2 border border-[#D1D5DC] w-full h-12 rounded-xl px-2">
              <Image
                src={searchIcon}
                width={20}
                height={20}
                alt="delete ICON"
                className=""
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name"
              />
            </div>
            <button
              onClick={filterData}
              className="bg-[#155DFC] rounded-xl px-8 py-3 text-white cursor-pointer"
            >
              Search
            </button>
          </div>
        </div>
        <div className="grid lg:grid-cols-4 grid-cols-1 md:grid-cols-3 gap-3 items-center justify-start py-5 mx-12">
          {dashboardData.products.length > 0 &&
            dashboardData.products.map((item, index: number) => {
              const inCart = dashboardData.cartProducts.find(
                (citem) => citem.id == item.id
              );
              return (
                <div key={index} className="bg-[#F3F4F6]">
                  <Link
                    href={`/product-details/${item.id}`}
                    className="cursor-pointer"
                  >
                    {item.images.length > 0 && (
                      <Image
                        src={item.images[0]}
                        height={50}
                        width={50}
                        alt="IMAGE"
                        className="w-full cursor-pointer"
                      />
                    )}
                  </Link>
                  <div className="bg-white px-5">
                    <p className="text-blue-500">{item.category}</p>
                    <p>{item.title}</p>
                    <div className="flex justify-between items-center ">
                      <p className="text-2xl">${item.price}</p>
                      <p className="text-md text-[#D08700]">★ {item.rating}</p>
                    </div>
                    <div className="flex items-center justify-center gap-1 py-5">
                      <div className="w-full">
                        {inCart ? (
                          <div className="flex justify-around items-center">
                            <button
                              className=""
                              onClick={() => decrementCall(inCart)}
                            >
                              -
                            </button>
                            <p>{inCart.total}</p>
                            <button
                              className=" "
                              onClick={() => incrementCall(inCart)}
                            >
                              +
                            </button>
                          </div>
                        ) : (
                          <button
                            className="bg-[#155DFC] w-full text-white rounded-xl py-2"
                            onClick={() => addToCart(item)}
                          >
                            Add to Cart
                          </button>
                        )}
                      </div>
                      <div className="bg-red-400 w-10 h-10 rounded-xl flex items-center justify-center">
                        <Image
                          src={deleteIcon}
                          width={20}
                          height={20}
                          alt="delete ICON"
                          className=""
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </>
  );
}

export default Home;
