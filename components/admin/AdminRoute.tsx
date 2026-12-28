"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

type AdminRouteProps = {
  link: { url: string; text: string; blank: boolean };
};

export default function AdminRoute({ link }: AdminRouteProps) {
  const pathname = usePathname();
  const isActive = pathname.startsWith(link.url);

  return (
    <>
      <Link
        className={`${
          isActive
            ? "bg-[#FFB31A] text-[#201C1A]"
            : "hover:bg-gray-100"
        } flex-1 md:flex-none text-center md:text-left whitespace-nowrap font-bold text-base md:text-lg px-4 py-3 border-r last-of-type:border-r-0 md:border-r-0 md:border-t md:last-of-type:border-b border-gray-200 transition-colors`}
        href={link.url}
        target={link.blank ? "_blank" : undefined}
      >
        {link.text}
      </Link>
    </>
  );
}
