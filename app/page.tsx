import { ToastContainer } from "react-toastify";
import Auth from "./(pages)/(auth)/login/Auth";

export default function Home() {
  return (
    <div>
      <Auth />
      <ToastContainer />
    </div>
  );
}
