"use client";

import { completeOrder } from "@/actions/complete-order-action";
import { OrderWithProducts } from "@/src/types";
import { formatCurrency } from "@/src/utils";
import { useState } from "react";
import { toast } from "react-toastify";

type OrderCardProps = {
  order: OrderWithProducts;
  onOrderCompleted?: () => void;
};

export default function OrderCard({ order, onOrderCompleted }: OrderCardProps) {
  const [isCompleting, setIsCompleting] = useState(false);

  const handleCompleteOrder = async (formData: FormData) => {
    setIsCompleting(true);
    await completeOrder(formData);
    setIsCompleting(false);
    toast.success(`Order for ${order.name} completed`);
    // Refrescamos al instante la lista de SWR sin esperar al intervalo
    onOrderCompleted?.();
  };

  return (
    <section
      aria-labelledby="summary-heading"
      className="rounded-lg bg-white border border-gray-200 shadow-sm px-4 py-6 sm:p-6 flex flex-col justify-between space-y-4"
    >
      <div>
        <p className="text-xl sm:text-2xl font-medium text-gray-900">
          Customer: {order.name}
        </p>
        <p className="text-base sm:text-lg font-medium text-gray-900 mt-4">
          Ordered Products:
        </p>
        <dl className="mt-4 space-y-3">
          {order.orderProducts.map((product) => (
            <div
              key={product.id}
              className="flex items-center gap-3 border-t border-gray-200 pt-3"
            >
              <dt className="flex items-center text-sm text-gray-600">
                <span className="font-black">
                  ({product.quantity}) {""}
                </span>
              </dt>
              <dd className="text-sm font-medium text-gray-900">
                {product.product.name}
              </dd>
            </div>
          ))}
          <div className="flex items-center justify-between border-t border-gray-200 pt-3">
            <dt className="text-base font-medium text-gray-900">
              Total to Pay:
            </dt>
            <dd className="text-base font-bold text-gray-900">
              {formatCurrency(order.total)}
            </dd>
          </div>
        </dl>
      </div>

      <form action={handleCompleteOrder}>
        <input type="hidden" value={order.id} name="order_id" />
        <input
          type="submit"
          disabled={isCompleting}
          className="bg-[#D7342A] hover:bg-[#AE261E] disabled:opacity-50 disabled:cursor-not-allowed text-white w-full mt-2 p-3 uppercase font-bold transition-colors cursor-pointer rounded"
          value={isCompleting ? "Completing..." : "Mark Order as Completed"}
        />
      </form>
    </section>
  );
}
