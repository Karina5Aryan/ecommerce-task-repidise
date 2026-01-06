"use client";

import Image from "next/image";
import logoIcon from "@/public/assets/images/logo.svg";
import cartIcon from "@/public/assets/images/cartIcon.svg";
import logoutIcon from "@/public/assets/images/LogoutIcon.svg";
import { useState } from "react";
import { useSelector } from "react-redux";
import { dashboardState } from "@/app/state/reducer/DashboardReducer";
import Link from "next/link";
import { useRouter } from "next/navigation";
function Header() {
  const [userDetail, setUserDetails] = useState({ name: "" });
  const router = useRouter();
  const dataState: dashboardState = useSelector(
    (state: any) => state.dashboardReducer
  );

  const totalProducts =
    dataState.cartProducts.length > 0 &&
    dataState.cartProducts.reduce(
      (accumulator, currentItem) => accumulator + currentItem.total,
      0
    );

  const logout = () => {
    localStorage.clear();
    router.replace("/login");
  };
  return (
    <div className="shadow-xl">
      <div className="flex items-center justify-between mx-auto container h-12.5">
        <div className="flex">
          <Link href={"/home"}>
            <Image
              src={logoIcon}
              height={30}
              width={30}
              alt="ICON"
              className=""
            />
          </Link>
          <p className="mx-2">eCOM</p>
        </div>
        <div className="flex items-center justify-center">
          <p className="mr-5">
            Welcom , {userDetail?.name ? userDetail.name : "Karina"}
          </p>
          <div>
            <p className="relative top-2 left-5 bg-red-500 text-center rounded-full text-sm text-white">
              {totalProducts}
            </p>
            <Link href={"/cart-page"}>
              <Image
                src={cartIcon}
                height={25}
                width={25}
                alt="cart"
                className="relative bottom-1"
              />
            </Link>
          </div>
          <button onClick={logout}>
            <Image
              src={logoutIcon}
              height={25}
              width={25}
              alt="cart"
              className="ml-10"
            />
          </button>
          <p className="ml-2">Logout</p>
        </div>
      </div>
    </div>
  );
}

export default Header;
