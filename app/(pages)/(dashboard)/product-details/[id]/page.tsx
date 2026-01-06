"use client";

import Image from "next/image";
import backIcon from "@/public/assets/images/backIcon.svg";
import { useDispatch, useSelector } from "react-redux";
import {
  cartProducts,
  dashboardState,
  ProductData,
} from "@/app/state/reducer/DashboardReducer";
import { useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  addToCartAction,
  decrementAction,
  incrementAction,
  removefromCartAction,
} from "@/app/state/Action";
import Header from "@/app/(pages)/components/Header";

function ProductDetail() {
  const params = useParams();
  const dispatch = useDispatch();
  const datas: any = useSelector((state) => state);
  const dashboardData: dashboardState = useSelector(
    (state: any) => state.dashboardReducer
  );
  const data: ProductData =
    dashboardData.products.find((item: any) => item.id == params.id) ||
    dashboardData.products[0];

  if (!data) {
    return <div></div>;
  }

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

  const inCart = dashboardData.cartProducts.find(
    (citem) => citem.id == data.id
  );

  return (
    <>
      <Header />
      <div className="container mx-auto pt-16 bg-[#F9FAFB]">
        <Link href={"/home"} className="flex items-center gap-5">
          <Image
            src={backIcon}
            height={20}
            width={20}
            alt="back"
            className=""
          />
          <p>Back</p>
        </Link>
        {data && (
          <div className="flex items-start justify-center bg-white gap-5 p-5 m-5">
            {data?.images.length > 0 ? (
              <Image
                src={data?.images[0]}
                height={20}
                width={20}
                alt="back"
                className="lg:w-1/2 w-full bg-[#F9FAFB] rounded-xl"
              />
            ) : (
              <div className="bg-blue-500 w-1/2" />
            )}
            <div className="lg:w-1/2 w-full py-5">
              <p className="text-blue-500  py-5">{data?.category}</p>
              <p className="  py-5">{data?.title}</p>
              <div className="flex items-center justify-start gap-5 py-5">
                <p className="text-3xl">${data?.price}</p>
                <p className="bg-red-200 px-3 py-1 rounded-full text-red-600">
                  {data?.discountPercentage} % OFF
                </p>
              </div>
              <div className="flex row">{Math.floor(data.rating)}</div>
              <p className="py-5">{data.description}</p>
              <div className="border-b border-gray-300 flex items-center justify-between py-2">
                <p>Brand</p>
                <p>{data.brand}</p>
              </div>
              <div className="border-b border-gray-300 flex items-center justify-between py-2">
                <p>Stock</p>
                <p>{data.stock}</p>
              </div>
              <div className="border-b border-gray-300 flex items-center justify-between py-2 mb-5">
                <p>SKU</p>
                <p>{data.sku}</p>
              </div>
              {inCart ? (
                <div className="flex justify-around items-center">
                  <button className="" onClick={() => decrementCall(inCart)}>
                    -
                  </button>
                  <p>{inCart.total}</p>
                  <button className=" " onClick={() => incrementCall(inCart)}>
                    +
                  </button>
                </div>
              ) : (
                <button
                  className="bg-[#155DFC] w-full text-white rounded-xl py-2 cursor-pointer"
                  onClick={() => addToCart(data)}
                >
                  Add to Cart
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default ProductDetail;

// const Stars = (number) => {
//   return(
//     [1,2,3,4,5].map((num)=>{
//       return(
//         <Image

//         />
//       )
//     })
//   )
// }
