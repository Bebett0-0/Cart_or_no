import { useContext } from "react";
import { ShopContext } from "./ShopContext";

export const useShop = () => {
  const context = useContext(ShopContext);

  return context;
};
