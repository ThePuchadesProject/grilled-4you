"use client";

import { useStore } from "@/src/store";
import ProductDetails from "./ProductDetails";
import { useMemo, useState } from "react";
import { formatCurrency } from "@/src/utils";
import { createOrder } from "@/actions/create-order-action";
import { OrderSchema } from "@/src/schema";
import { toast } from "react-toastify";

export default function OrderSummary() {
  const order = useStore((state) => state.order);
  const clearOrder = useStore((state) => state.clearOrder);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const total = useMemo(
    () => order.reduce((total, item) => total + item.quantity * item.price, 0),
    [order],
  );

  const handleCreateOrder = async (formData: FormData) => {
    const data = {
      name: formData.get("name"),
      total,
      order,
    };

    const result = OrderSchema.safeParse(data);
    if (!result.success) {
      result.error.issues.forEach((issue) => {
        toast.error(issue.message);
      });

      return;
    }

    setIsSubmitting(true);
    const response = await createOrder(data);
    setIsSubmitting(false);

    if (response?.errors) {
      response.errors.forEach((issue) => {
        toast.error(issue.message);
      });
      return;
    }

    toast.success("Order Placed Successfully");
    clearOrder();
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
              className="bg-gray-100 border border-gray-300 rounded-md p-2.5 w-full focus:outline-none focus:ring-2 focus:ring-[#D7342A]/30 focus:border-[#D7342A]"
              name="name"
            />
            <input
              type="submit"
              disabled={isSubmitting}
              className="py-2.5 rounded-md uppercase text-white bg-[#201C1A] hover:bg-stone-800 disabled:opacity-50 disabled:cursor-not-allowed w-full text-center transition-colors cursor-pointer font-bold"
              value={isSubmitting ? "Sending..." : "Confirm order"}
            />
          </form>
        </div>
      )}
    </aside>
  );
}
