"use client";

import { Category } from "@/src/generated/prisma/client";
import Image from "next/image";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useStore } from "@/src/store";

type CategoryIconProps = {
  category: Category;
};

export default function CategoryIcon({ category }: CategoryIconProps) {
  const params = useParams<{ category: string }>();
  const mobileTab = useStore((state) => state.mobileTab);
  const setMobileTab = useStore((state) => state.setMobileTab);
  const isActive = category.slug === params.category;

  const activeClasses = isActive
    ? mobileTab === "order"
      ? "md:bg-[#FFB31A] md:text-[#201C1A] hover:bg-[#2E2825]"
      : "bg-[#FFB31A] text-[#201C1A]"
    : "hover:bg-[#2E2825]";

  return (
    <Link
      href={`/order/${category.slug}`}
      onClick={() => setMobileTab("menu")}
      className={`${activeClasses} flex items-center gap-3 md:gap-4 shrink-0 md:w-full px-4 py-3 transition-colors`}
    >
      <div className="relative size-10 md:size-14 shrink-0">
        <Image
          src={`/icon_${category.slug}.svg`}
          alt={`Category Image: ${category.name}`}
          fill
        />
      </div>
      <span className="text-base md:text-lg font-bold whitespace-nowrap">
        {category.name}
      </span>
    </Link>
  );
}
