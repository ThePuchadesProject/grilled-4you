import type { Metadata } from "next";
import ProductSearchForm from "@/components/products/ProductSearchForm";
import ProductsPagination from "@/components/products/ProductsPagination";
import ProductTable from "@/components/products/ProductsTable";
import Heading from "@/components/ui/Heading";
import { prisma } from "@/src/lib/prisma";
import Link from "next/link";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Manage Products",
};

async function productCount() {
  return await prisma.product.count();
}

async function getProducts(page: number, pageSize: number) {
  const skip = (page - 1) * pageSize;
  const products = await prisma.product.findMany({
    take: pageSize,
    skip: skip,
    include: {
      category: true,
    },
  });
  return products;
}

export type ProductsWithCategory = Awaited<ReturnType<typeof getProducts>>;

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { page: string };
}) {
  const page = +searchParams.page || 1;
  const pageSize = 10;

  if (page < 0) redirect("/admin/products");

  const [products, totalProducts, categories] = await Promise.all([
    getProducts(page, pageSize),
    productCount(),
    prisma.category.findMany(),
  ]);

  const totalPages = Math.ceil(totalProducts / pageSize);

  if (totalPages > 0 && page > totalPages) redirect("/admin/products");

  return (
    <>
      <Heading>Manage Products</Heading>

      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <Link
          href={"/admin/products/new"}
          className="bg-[#FFB31A] hover:bg-[#e5a015] text-[#201C1A] w-full lg:w-auto shrink-0 rounded-md text-base px-6 py-2.5 text-center font-bold transition-colors cursor-pointer"
        >
          Create Product
        </Link>

        <ProductSearchForm categories={categories} />
      </div>

      <ProductTable products={products} />

      <ProductsPagination page={page} totalPages={totalPages} />
    </>
  );
}
