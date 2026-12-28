import Heading from "@/components/ui/Heading";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="text-center">
      <Heading>Product Not Found</Heading>
      <Link
        href="/admin/products"
        className="bg-[#FFB31A] text-[#201C1A] px-10 py-3 text-xl text-center font-bold cursor-pointer w-full lg:w-auto"
      >
        Go to Products
      </Link>
    </div>
  );
}
