"use client";

import { updateProduct } from "@/actions/update-product-action";
import { ProductFormSchema } from "@/src/schema";
import { useParams, useRouter } from "next/navigation";
import { ReactNode, useState } from "react";
import { toast } from "react-toastify";

export default function EditProductForm({ children }: { children: ReactNode }) {
  const router = useRouter();
  const params = useParams();
  const id = +params.id!;
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (formData: FormData) => {
    const data = {
      name: formData.get("name"),
      price: formData.get("price"),
      categoryId: formData.get("categoryId"),
    };
    const result = ProductFormSchema.safeParse(data);
    if (!result.success) {
      result.error.issues.forEach((issue) => {
        toast.error(issue.message);
      });
      return;
    }

    setIsSubmitting(true);
    const response = await updateProduct(formData, id);
    setIsSubmitting(false);

    if (response?.errors) {
      response.errors.forEach((issue) => {
        toast.error(issue.message);
      });
      return;
    }

    toast.success("Product updated successfully");
    router.push("/admin/products");
  };
  return (
    <>
      <div className="bg-white mt-6 sm:mt-10 px-4 sm:px-6 py-6 sm:py-10 rounded-md shadow-md max-w-3xl mx-auto">
        <form className="space-y-5" action={handleSubmit}>
          {children}

          <input
            type="submit"
            disabled={isSubmitting}
            value={isSubmitting ? "Saving..." : "Save Changes"}
            className="bg-[#D7342A] hover:bg-[#AE261E] disabled:opacity-50 disabled:cursor-not-allowed text-white w-full mt-5 p-3 rounded-md uppercase font-bold transition-colors cursor-pointer"
          />
        </form>
      </div>
    </>
  );
}
