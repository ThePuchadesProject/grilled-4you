"use client";

import { useState } from "react";
import { SearchSchema } from "@/src/schema";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { XMarkIcon } from "@heroicons/react/24/outline";

export default function ProductSearchForm() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const handleSearchForm = (formData: FormData) => {
    const data = {
      search: formData.get("search"),
    };
    const result = SearchSchema.safeParse(data);

    if (!result.success) {
      result.error.issues.forEach((issue) => {
        toast.error(issue.message);
      });
      return;
    }

    // Limpiamos el campo tras lanzar la búsqueda
    setSearch("");
    router.push(`/admin/products/search?search=${result.data.search}`);
  };

  return (
    <form action={handleSearchForm} className="flex items-center">
      <div className="relative flex-1">
        <input
          type="text"
          placeholder="Search for Product"
          className="p-2 pr-8 placeholder-gray-400 w-full"
          name="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 cursor-pointer"
          >
            <XMarkIcon className="h-5 w-5" />
          </button>
        )}
      </div>

      <input
        type="submit"
        value={"Search"}
        className="bg-[#D7342A] hover:bg-[#AE261E] p-2 uppercase text-white cursor-pointer"
      />
    </form>
  );
}
