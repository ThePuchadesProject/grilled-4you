import { Product } from "@/src/generated/prisma/client";
import { formatCurrency, getImagePath } from "@/src/utils";
import Image from "next/image";
import AddProductButton from "./AddProductButton";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const imagePath = getImagePath(product.image);
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow bg-white flex flex-col">
      <Image
        src={imagePath}
        alt={`Product Image: ${product.name}`}
        width={400}
        height={500}
        className="w-full h-56 sm:h-64 object-cover"
      />
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-2xl font-bold">{product.name}</h3>
          <p className="mt-5 font-black text-4xl text-[#D7342A]">
            {formatCurrency(product.price)}
          </p>
        </div>
        <AddProductButton product={product} />
      </div>
    </div>
  );
}
