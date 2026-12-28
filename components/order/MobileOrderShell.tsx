"use client";

import { useEffect, useMemo } from "react";
import { useParams } from "next/navigation";
import { Squares2X2Icon, ShoppingBagIcon } from "@heroicons/react/24/outline";
import { useStore } from "@/src/store";
import { formatCurrency } from "@/src/utils";

type MobileOrderShellProps = {
  sidebar: React.ReactNode;
  summary: React.ReactNode;
  children: React.ReactNode;
  notification: React.JSX.Element;
};

export default function MobileOrderShell({
  sidebar,
  summary,
  children,
  notification,
}: MobileOrderShellProps) {
  // Controlamos la pestaña activa solo en móvil ("menu" | "order")
  const activeTab = useStore((state) => state.mobileTab);
  const setActiveTab = useStore((state) => state.setMobileTab);
  const params = useParams<{ category?: string }>();
  const order = useStore((state) => state.order);

  const totalItems = useMemo(
    () => order.reduce((acc, item) => acc + item.quantity, 0),
    [order],
  );
  const totalAmount = useMemo(
    () => order.reduce((acc, item) => acc + item.quantity * item.price, 0),
    [order],
  );

  // Si el usuario pulsa otra categoría arriba, volvemos a la pestaña del menú
  useEffect(() => {
    setActiveTab("menu");
  }, [params.category, setActiveTab]);

  return (
    <>
      <div className="md:flex">
        {sidebar}

        <main
          className={`${
            activeTab === "menu" ? "block" : "hidden md:block"
          } bg-[#EFEEEB] md:flex-1 md:h-screen md:overflow-y-auto p-5 pb-24 md:pb-5`}
        >
          {children}
        </main>

        <div
          className={
            activeTab === "order" ? "block pb-20 md:pb-0" : "hidden md:block"
          }
        >
          {summary}
        </div>

        {/* Barra inferior fija de dos pestañas para acceso rápido en móvil */}
        <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#201C1A] border-t border-stone-700 grid grid-cols-2">
          <button
            type="button"
            onClick={() => setActiveTab("menu")}
            className={`${
              activeTab === "menu"
                ? "bg-[#D7342A] text-white"
                : "text-stone-300 hover:bg-[#2E2825]"
            } flex items-center justify-center gap-2 py-3.5 font-bold text-base transition-colors`}
          >
            <Squares2X2Icon className="size-6" />
            <span>Menu</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("order")}
            className={`${
              activeTab === "order"
                ? "bg-[#D7342A] text-white"
                : "text-stone-300 hover:bg-[#2E2825]"
            } flex items-center justify-center gap-2 py-3.5 font-bold text-base transition-colors`}
          >
            <ShoppingBagIcon className="size-6" />
            <span>Order {totalItems > 0 ? `(${totalItems})` : ""}</span>
            {totalItems > 0 && (
              <span className="text-xs font-black bg-white text-[#201C1A] px-2 py-0.5 rounded-full">
                {formatCurrency(totalAmount)}
              </span>
            )}
          </button>
        </div>
      </div>

      {notification}
    </>
  );
}
