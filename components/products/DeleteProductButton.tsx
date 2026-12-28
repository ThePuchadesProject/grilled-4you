"use client";

import { deleteProduct } from "@/actions/delete-product-action";
import { useState } from "react";
import { toast } from "react-toastify";

type DeleteProductButtonProps = {
  id: number;
  name: string;
};

export default function DeleteProductButton({
  id,
  name,
}: DeleteProductButtonProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    const confirmed = window.confirm(`Are you sure you want to delete "${name}"?`);
    if (!confirmed) return;

    setIsDeleting(true);
    const response = await deleteProduct(id);
    setIsDeleting(false);

    if (response?.error) {
      toast.error(response.error);
      return;
    }

    toast.success("Product deleted successfully");
  };

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={isDeleting}
      className="text-red-600 hover:text-red-800 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
    >
      {isDeleting ? "Deleting..." : "Delete"}
      <span className="sr-only">, {name}</span>
    </button>
  );
}
