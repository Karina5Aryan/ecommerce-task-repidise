import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const getAPI = async (url : string) => {
  try {
    const response = await axios.get(url);
    if(response.status == 200){
        return response.data;
    }
    else{
        return response;
    }
  } catch (error: any) {
    const msg = error.message || error.response.message || 'Error getting data..'
    toast.error(msg);
    return msg;
  }
};

export const postAPI = async (url: string , data : object) => {
  try {
    const response = await axios.post(url , data);
    console.log(response)
    if (response.status == 200) {
      return response;
    } else {
      return response;
    }
  } catch (error: any) {
    console.log(error)
    const msg =
      error.response.data.message || "Error getting data..";
    toast.error(msg);
    return { status: error.status, msg:msg };
  }
};

export const patchAPI = async (url: string , data : object) => {
  try {
    const response = await axios.patch(url , data);
    if (response.status == 200) {
      return response;
    } else {
      return response;
    }
  } catch (error: any) {
    const msg =
      error.message || error.response.message || "Error getting data..";
    toast.error(msg);
    return msg;
  }
};

export const deleteAPI = async (url: string , data : object) => {
  try {
    const response = await axios.delete(url , data);
    if (response.status == 200) {
      return response;
    } else {
      return response;
    }
  } catch (error: any) {
    const msg =
      error.message || error.response.message || "Error getting data..";
    toast.error(msg);
    return msg;
  }
};



