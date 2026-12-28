import { prisma } from "@/src/lib/prisma";
import CategoryIcon from "../ui/CategoryIcon";
import Logo from "../ui/Logo";

async function getCategories() {
  return await prisma.category.findMany();
}

export default async function OrderSidebar() {
  const categories = await getCategories();

  return (
    <aside className="sticky top-0 z-30 md:static md:w-56 lg:w-64 xl:w-72 md:shrink-0 md:h-screen md:overflow-y-auto scrollbar-dark bg-[#201C1A] text-white shadow-md md:shadow-none">
      <Logo variant="dark" />
      <nav className="flex md:flex-col overflow-x-auto md:overflow-x-visible md:mt-4">
        {categories.map((category) => (
          <CategoryIcon key={category.id} category={category} />
        ))}
      </nav>
    </aside>
  );
}
