"use client";

import { deleteProduct } from "@/actions/delete-product-action";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

type DeleteProductButtonProps = {
  id: number;
  name: string;
};

export default function DeleteProductButton({
  id,
  name,
}: DeleteProductButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Cerramos el modal con la tecla Escape si no se está borrando
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isDeleting) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isDeleting]);

  const handleClose = () => {
    if (!isDeleting) setIsOpen(false);
  };

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    const response = await deleteProduct(id);
    setIsDeleting(false);
    setIsOpen(false);

    if (response?.error) {
      toast.error(response.error);
      return;
    }

    toast.success("Product deleted successfully");
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="text-red-600 hover:text-red-800 cursor-pointer"
      >
        Delete
        <span className="sr-only">, {name}</span>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 whitespace-normal"
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`delete-modal-title-${id}`}
        >
          <div
            className="w-full max-w-md rounded-lg bg-white p-6 text-left shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100">
                <ExclamationTriangleIcon className="h-6 w-6 text-[#D7342A]" />
              </div>

              <div className="space-y-2">
                <h2
                  id={`delete-modal-title-${id}`}
                  className="text-lg font-bold text-[#201C1A]"
                >
                  Delete product
                </h2>
                <p className="text-sm text-gray-600">
                  Are you sure you want to delete{" "}
                  <span className="font-semibold text-gray-900">{name}</span>?
                  This action cannot be undone.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
              <button
                type="button"
                onClick={handleClose}
                disabled={isDeleting}
                className="rounded border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={isDeleting}
                className="rounded bg-[#D7342A] px-4 py-2 text-sm font-bold text-white hover:bg-[#AE261E] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {isDeleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
