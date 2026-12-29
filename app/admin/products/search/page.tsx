import type { Metadata } from "next";
import ProductSearchForm from "@/components/products/ProductSearchForm";
import ProductTable from "@/components/products/ProductsTable";
import Heading from "@/components/ui/Heading";
import { Prisma } from "@/src/generated/prisma/client";
import { prisma } from "@/src/lib/prisma";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Search Products",
};

type SearchPageProps = {
  searchParams: {
    search?: string;
    category?: string;
    minPrice?: string;
    maxPrice?: string;
    sort?: string;
  };
};

async function searchProducts({
  search,
  category,
  minPrice,
  maxPrice,
  sort,
}: SearchPageProps["searchParams"]) {
  const where: Prisma.ProductWhereInput = {};

  if (search?.trim()) {
    where.name = {
      contains: search.trim(),
      mode: "insensitive",
    };
  }

  const parsedCategory = Number(category);
  if (category && Number.isInteger(parsedCategory) && parsedCategory > 0) {
    where.categoryId = parsedCategory;
  }

  const parsedMin = minPrice !== undefined && minPrice !== "" ? Number(minPrice) : NaN;
  const parsedMax = maxPrice !== undefined && maxPrice !== "" ? Number(maxPrice) : NaN;

  if (Number.isFinite(parsedMin) || Number.isFinite(parsedMax)) {
    where.price = {};
    if (Number.isFinite(parsedMin)) where.price.gte = parsedMin;
    if (Number.isFinite(parsedMax)) where.price.lte = parsedMax;
  }

  let orderBy: Prisma.ProductOrderByWithRelationInput = { id: "asc" };
  if (sort === "name_asc") orderBy = { name: "asc" };
  if (sort === "name_desc") orderBy = { name: "desc" };
  if (sort === "price_asc") orderBy = { price: "asc" };
  if (sort === "price_desc") orderBy = { price: "desc" };

  return await prisma.product.findMany({
    where,
    orderBy,
    include: {
      category: true,
    },
  });
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const [products, categories] = await Promise.all([
    searchProducts(searchParams),
    prisma.category.findMany(),
  ]);

  const title = searchParams.search?.trim()
    ? `Search Results: "${searchParams.search.trim()}" (${products.length})`
    : `Filtered Products (${products.length})`;

  return (
    <>
      <Heading>{title}</Heading>

      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <Link
          href={"/admin/products"}
          className="bg-[#FFB31A] hover:bg-[#e5a015] text-[#201C1A] w-full lg:w-auto shrink-0 rounded-md text-base px-6 py-2.5 text-center font-bold transition-colors cursor-pointer"
        >
          Back to Products
        </Link>

        <ProductSearchForm categories={categories} />
      </div>

      {products.length ? (
        <ProductTable products={products} />
      ) : (
        <div className="mt-10 rounded-lg border border-gray-200 bg-white p-8 text-center">
          <p className="text-lg font-medium text-gray-700">
            No products match your filters.
          </p>
        </div>
      )}
    </>
  );
}
