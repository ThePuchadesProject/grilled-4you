"use client";

import { ProductSchema } from "@/src/schema";
import { ReactNode } from "react";
import { toast } from "react-toastify";

export default function AddProductForm({ children }: { children: ReactNode }) {
  const handleSubmit = async (formData: FormData) => {
    const data = {
      name: formData.get("name"),
      price: formData.get("price"),
      categoryId: formData.get("categoryId"),
    };
    const result = ProductSchema.safeParse(data);
    if (!result.success) {
      result.error.issues.forEach((issue) => {
        toast.error(issue.message);
      });
      return;
    }
  };
  return (
    <>
      <div className="bg-white mt-10 px-5 py-10 rounded-md shadow-md max-w-3xl mx-auto">
        <form className="space-y-5" action={handleSubmit}>
          {children}

          <input
            type="submit"
            value="Register Product"
            className="bg-[#D7342A] hover:bg-[#AE261E] text-white w-full mt-5 p-3 uppercase font-bold cursor-pointer"
          />
        </form>
      </div>
    </>
  );
}
