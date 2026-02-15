import { redirect } from "react-router-dom";
import Cookies from "js-cookie";

export const authLoader = () => {
  const token = Cookies.get("token");
  console.log(token);
  if (!token) {
    return redirect("/login");
  }
  return null;
};
