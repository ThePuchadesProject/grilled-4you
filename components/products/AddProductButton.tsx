"use client";

import { Product } from "@/src/generated/prisma/client";
import { useStore } from "@/src/store";

type AddProductButtonProps = {
  product: Product;
};

export default function AddProductButton({ product }: AddProductButtonProps) {
  const addToOrder = useStore((state) => state.addToOrder);
  return (
    <button
      type="button"
      className="bg-[#D7342A] hover:bg-[#AE261E] text-white w-full mt-5 p-3 rounded-md uppercase font-bold transition-colors cursor-pointer"
      onClick={() => addToOrder(product)}
    >
      Add
    </button>
  );
}
