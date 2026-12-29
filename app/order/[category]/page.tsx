import type { Metadata } from "next";
import ProductCard from "@/components/products/ProductCard";
import Heading from "@/components/ui/Heading";
import { prisma } from "@/src/lib/prisma";
import { formatCategoryName } from "@/src/utils";

export function generateMetadata({
  params,
}: {
  params: { category: string };
}): Metadata {
  return {
    title: formatCategoryName(params.category),
  };
}

async function getProducts(category: string) {
  const products = await prisma.product.findMany({
    where: {
      category: {
        slug: category,
      },
    },
  });

  return products;
}

export default async function OrderPage({
  params,
}: {
  params: { category: string };
}) {
  const products = await getProducts(params.category);

  return (
    <>
      <h1 className="text-4xl mt-2 text-[#201C1A] font-bold">
        {formatCategoryName(params.category)}
      </h1>
      <Heading>Choose and customize your order below</Heading>
      <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-4 items-stretch">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
