import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";

const CartTotal = () => {
  const { currency, delivery_fee, getCartAmount, cartItems, loading } = useContext(ShopContext);

  const [subtotal, setSubtotal] = useState(0);
  const [total, setTotal] = useState(0);

  // Update when cart changes
  useEffect(() => {
    const sub = getCartAmount();
    const tot = sub + delivery_fee;

    setSubtotal(sub);
    setTotal(tot);

    localStorage.setItem("cartAmount", sub);
    localStorage.setItem("totalAmount", tot);
  }, [cartItems]);

  // Load from localStorage on refresh
  useEffect(() => {
    const sub = Number(localStorage.getItem("cartAmount")) || 0;
    const tot = Number(localStorage.getItem("totalAmount")) || 0;

    setSubtotal(sub);
    setTotal(tot);
  }, []);


  if (loading) return <p>Loading...</p>;
  return (
    <div className="w-full">
      <div className="text-2xl">
        <Title text1={"CART"} text2={"TOTALS"} />
      </div>

      <div className="flex flex-col gap-2 mt-2 text-sm">
        <div className="flex justify-between">
          <p>Subtotal</p>
          <p>{currency} {subtotal}.00</p>
        </div>

        <hr />

        <div className="flex justify-between">
          <p>Shipping Fee</p>
          <p className="text-green-400">{currency} {delivery_fee}.00</p>
        </div>

        <hr />

        <div className="flex justify-between">
          <b>Total</b>
          <b>{currency} {total}.00</b>
        </div>
      </div>
    </div>
  );
};

export default CartTotal;
