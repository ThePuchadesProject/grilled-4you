"use client";

import { useStore } from "@/src/store";
import ProductDetails from "./ProductDetails";
import { useMemo } from "react";
import { formatCurrency } from "@/src/utils";

export default function OrderSummary() {
  const order = useStore((state) => state.order);
  const total = useMemo(
    () => order.reduce((total, item) => total + item.quantity * item.price, 0),
    [order],
  );
  return (
    <aside className="md:h-screen md:overflow-y-auto md:w-72 lg:w-80 xl:w-96 md:shrink-0 p-5 bg-white">
      <h1 className="text-4xl text-center font-black">Your order</h1>

      {order.length === 0 ? (
        <p className="text-center my-10">The cart is empty</p>
      ) : (
        <div className="mt-5">
          {order.map((item) => (
            <ProductDetails key={item.id} item={item} />
          ))}

          <p className="text-2xl mt-10 text-center">
            Total to pay: {""}
            <span className="font-bold">{formatCurrency(total)}</span>
          </p>
        </div>
      )}
    </aside>
  );
}
