import { prisma } from "@/src/lib/prisma";

async function getCategories() {
  return await prisma.category.findMany();
}

export default async function OrderSidebar() {
  const categories = await getCategories();
  console.log(categories);

  return (
    <aside className="md:w-72 md:h-screen bg-[#201C1A] text-white">
      OrderSidebar
    </aside>
  );
}
