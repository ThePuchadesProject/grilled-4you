"use client";

import { useState } from "react";
import { Category } from "@/src/generated/prisma/client";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
import {
  AdjustmentsHorizontalIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

type ProductSearchFormProps = {
  categories: Category[];
};

export default function ProductSearchForm({
  categories,
}: ProductSearchFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");
  const [sort, setSort] = useState(searchParams.get("sort") || "");

  const activeFiltersCount = [category, minPrice, maxPrice, sort].filter(
    Boolean,
  ).length;
  const [showFilters, setShowFilters] = useState(activeFiltersCount > 0);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedSearch = search.trim();

    if (!trimmedSearch && !category && !minPrice && !maxPrice && !sort) {
      toast.error("Enter a search term or select at least one filter");
      return;
    }

    if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) {
      toast.error("Minimum price cannot be greater than maximum price");
      return;
    }

    const params = new URLSearchParams();
    if (trimmedSearch) params.set("search", trimmedSearch);
    if (category) params.set("category", category);
    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);
    if (sort) params.set("sort", sort);

    router.push(`/admin/products/search?${params.toString()}`);
  };

  const handleClearAll = () => {
    setSearch("");
    setCategory("");
    setMinPrice("");
    setMaxPrice("");
    setSort("");
    setShowFilters(false);
    router.push("/admin/products");
  };

  const hasAnyFilter = Boolean(search || activeFiltersCount > 0);

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full lg:w-auto space-y-3"
    >
      <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
        <div className="relative flex-1 min-w-[200px] lg:w-72">
          <input
            type="text"
            placeholder="Search for Product"
            className="p-2.5 pr-8 rounded-md border border-gray-300 bg-white placeholder-gray-400 w-full focus:outline-none focus:ring-2 focus:ring-[#D7342A]/30 focus:border-[#D7342A]"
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

        <button
          type="button"
          onClick={() => setShowFilters((prev) => !prev)}
          className={`${
            showFilters || activeFiltersCount > 0
              ? "bg-[#201C1A] text-white border-[#201C1A]"
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
          } flex items-center gap-1.5 px-3.5 py-2.5 rounded-md border text-sm font-semibold transition-colors cursor-pointer`}
        >
          <AdjustmentsHorizontalIcon className="h-5 w-5" />
          <span>Filters</span>
          {activeFiltersCount > 0 && (
            <span className="ml-0.5 rounded-full bg-[#FFB31A] px-1.5 py-0.5 text-xs font-bold text-[#201C1A] leading-none">
              {activeFiltersCount}
            </span>
          )}
        </button>

        <button
          type="submit"
          className="bg-[#D7342A] hover:bg-[#AE261E] px-4 py-2.5 rounded-md border border-[#D7342A] uppercase font-bold text-sm text-white transition-colors cursor-pointer"
        >
          Search
        </button>
      </div>

      {showFilters && (
        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="space-y-1">
            <label
              htmlFor="filter-category"
              className="text-xs font-semibold uppercase tracking-wide text-gray-600"
            >
              Category
            </label>
            <select
              id="filter-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-md border border-gray-300 bg-white p-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#D7342A]/30 focus:border-[#D7342A]"
            >
              <option value="">All categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label
              htmlFor="filter-min-price"
              className="text-xs font-semibold uppercase tracking-wide text-gray-600"
            >
              Min price (€)
            </label>
            <input
              id="filter-min-price"
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="w-full rounded-md border border-gray-300 bg-white p-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#D7342A]/30 focus:border-[#D7342A]"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="filter-max-price"
              className="text-xs font-semibold uppercase tracking-wide text-gray-600"
            >
              Max price (€)
            </label>
            <input
              id="filter-max-price"
              type="number"
              min="0"
              step="0.01"
              placeholder="50.00"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-full rounded-md border border-gray-300 bg-white p-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#D7342A]/30 focus:border-[#D7342A]"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="filter-sort"
              className="text-xs font-semibold uppercase tracking-wide text-gray-600"
            >
              Sort by
            </label>
            <select
              id="filter-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="w-full rounded-md border border-gray-300 bg-white p-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#D7342A]/30 focus:border-[#D7342A]"
            >
              <option value="">Default</option>
              <option value="name_asc">Name (A–Z)</option>
              <option value="name_desc">Name (Z–A)</option>
              <option value="price_asc">Price (Low to High)</option>
              <option value="price_desc">Price (High to Low)</option>
            </select>
          </div>

          {hasAnyFilter && (
            <div className="sm:col-span-2 lg:col-span-4 flex justify-end pt-1">
              <button
                type="button"
                onClick={handleClearAll}
                className="text-sm font-semibold text-[#D7342A] hover:text-[#AE261E] cursor-pointer"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      )}
    </form>
  );
}
