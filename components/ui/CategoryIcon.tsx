"use client";

import { Category } from "@/src/generated/prisma/client";
import Image from "next/image";
import { useParams } from "next/navigation";
import Link from "next/link";

type CategoryIconProps = {
  category: Category;
};

export default function CategoryIcon({ category }: CategoryIconProps) {
  const params = useParams<{ category: string }>();
  return (
    <div
      className={`${category.slug === params.category ? "bg-amber-400 text-black" : ""} flex items-center gap-4 w-full p-3`}
    >
      <div className="relative size-16">
        <Image
          src={`/icon_${category.slug}.svg`}
          alt={`Category Image: ${category.name}`}
          fill
        />
      </div>
      <Link className="text-lg font-bold" href={`/order/${category.slug}`}>
        {category.name}
      </Link>
    </div>
  );
}
