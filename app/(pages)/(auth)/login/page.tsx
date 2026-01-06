"use client";

import Image from "next/image";
import UsernameIcon from "@/public/assets/images/username.svg";
import PasswordIcon from "@/public/assets/images/password.svg";
import { useState } from "react";
import Auth from "./Auth";
import Joi from "joi";
import { postAPI } from "../../utils/api";
import { toast, ToastContainer } from "react-toastify";
import { useDispatch } from "react-redux";
import { loginUserAction } from "@/app/state/Action";
import { useRouter } from "next/navigation";

function Login() {
  const dispatch = useDispatch();
  const router = useRouter();
  const [data, setData] = useState({
    username: "emilys",
    password: "emilyspass",
  });

  const [error, setError] = useState({
    username: "",
    email: "",
  });

  const changeHandler = (e: any) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async () => {
    const errors = schema.validate(data);
    console.log(errors);
    if (errors?.error) {
      return;
    } else {
      //
      const res: any = await postAPI("https://dummyjson.com/auth/login", data);
      console.log("RES", res);
      if (res?.data) {
        dispatch(loginUserAction(res.data));
        router.replace("/home");
        toast.success("USer Login");
      } else {
        toast.error(res.msg || "Something went wrong while login user");
      }
    }
  };

  const schema = Joi.object({
    username: Joi.string().required(),
    password: Joi.string().required(),
  });

  return (
    <div className="flex h-screen w-screen justify-center items-center bg-white">
      <div className="flex flex-col justify-around shadow-2xl p-5 rounded-b-lg w-100 ">
        <div className="bg-[#155DFC] self-center rounded-full h-12 w-12 flex justify-center items-center">
          <Image
            src={UsernameIcon}
            height={10}
            width={10}
            alt="image"
            className="w-8 h-8"
          />
        </div>
        <p className="text-lg text-center">eCOM</p>
        <p className="text-lg text-center">Sign in to access the dashboard</p>
        <div className="mt-5">
          <p className="pb-2">Username</p>
          <div className="border border-[#D1D5DC] flex rounded items-center p-2 gap-2">
            <Image
              src={UsernameIcon}
              height={10}
              width={10}
              alt="image"
              className="w-5 h-5"
            />
            <input
              placeholder="Enter Username"
              className="w-full"
              name="username"
              value={data.username}
              onChange={changeHandler}
            />
          </div>
          <p className="pb-2">Password</p>
          <div className="border border-[#D1D5DC] flex rounded items-center p-2 gap-2">
            <Image
              src={PasswordIcon}
              height={10}
              width={10}
              alt="image"
              className="w-5 h-5"
            />
            <input
              placeholder="Enter password"
              className="w-full"
              name="password"
              value={data.password}
              onChange={changeHandler}
              type="password"
            />
          </div>
        </div>
        <button
          onClick={handleLogin}
          className="text-white flex items-center justify-center w-full bg-[#155DFC] my-5 h-10 rounded cursor-pointer"
        >
          <p className="text-center">Sign In</p>
        </button>
      </div>
      <ToastContainer />
    </div>
  );
}

export default Login;
