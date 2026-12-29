"use client";

import LatestOrderItem from "@/components/order/LatestOrderItem";
import Logo from "@/components/ui/Logo";
import { OrderWithProducts } from "@/src/types";
import useSWR from "swr";

export default function OrdersPage() {
  const url = "/orders/api";
  const fetcher = () =>
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch ready orders");
        return res.json();
      })
      .then((data) => data);

  const { data, error, isLoading } = useSWR<OrderWithProducts[]>(url, fetcher, {
    refreshInterval: 15000,
    revalidateOnFocus: false,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#EFEEEB]">
        <p className="text-xl font-bold text-[#201C1A]">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#EFEEEB] p-6">
        <p className="text-lg font-semibold text-[#D7342A]">
          Could not load ready orders. Please try again.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#EFEEEB] px-4 sm:px-6 pb-12">
      <div className="max-w-6xl mx-auto pt-8 sm:pt-12">
        <Logo variant="light" />
        <h1 className="text-center mt-4 text-4xl sm:text-5xl lg:text-6xl font-black text-[#201C1A]">
          Orders Ready
        </h1>

        {data && data.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            {data.map((order) => (
              <LatestOrderItem key={order.id} order={order} />
            ))}
          </div>
        ) : (
          <div className="mt-10 max-w-md mx-auto rounded-lg border border-gray-200 bg-white p-8 text-center shadow-sm">
            <p className="text-lg font-medium text-gray-600">
              No orders are ready right now.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
