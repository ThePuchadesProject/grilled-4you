"use client";

import { useStore } from "@/src/store";
import ProductDetails from "./ProductDetails";
import { useMemo } from "react";
import { formatCurrency } from "@/src/utils";
import { createOrder } from "@/actions/create-order-action";
import { OrderSchema } from "@/src/schema";
import { toast } from "react-toastify";

export default function OrderSummary() {
  const order = useStore((state) => state.order);
  const total = useMemo(
    () => order.reduce((total, item) => total + item.quantity * item.price, 0),
    [order],
  );

  const handleCreateOrder = (formData: FormData) => {
    const data = {
      name: formData.get("name"),
    };

    const result = OrderSchema.safeParse(data);
    if (!result.success) {
      result.error.issues.forEach((issue) => {
        toast.error(issue.message);
      });
    }

    createOrder();
  };

  return (
    <aside className="md:h-screen md:overflow-y-auto md:w-72 lg:w-80 xl:w-96 md:shrink-0 p-5 bg-white">
      <h1 className="text-4xl text-center font-black">Your order</h1>

      {order.length === 0 ? (
        <p className="text-center my-10">The order is empty</p>
      ) : (
        <div className="mt-5">
          {order.map((item) => (
            <ProductDetails key={item.id} item={item} />
          ))}

          <p className="text-2xl mt-10 text-center">
            Total to pay: {""}
            <span className="font-bold">{formatCurrency(total)}</span>
          </p>

          <form className="w-full mt-10 space-y-5" action={handleCreateOrder}>
            <input
              type="text"
              placeholder="Your Name"
              className="bg-gray-100 border-gray-200 p-2 w-full"
              name="name"
            />
            <input
              type="submit"
              className="py-2 rounded uppercase text-white bg-black w-full text-center cursor-pointer font-bold"
              value="Confirm order"
            />
          </form>
        </div>
      )}
    </aside>
  );
}
