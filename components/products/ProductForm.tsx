import { prisma } from "@/src/lib/prisma";
import ImageUpload from "./ImageUpload";
import { Product } from "@/src/generated/prisma/client";

async function getCategories() {
  return await prisma.category.findMany();
}

type ProductFormProps = {
  product?: Product;
};

export default async function ProductForm({ product }: ProductFormProps) {
  const categories = await getCategories();

  return (
    <>
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-800" htmlFor="name">
          Name:
        </label>
        <input
          id="name"
          type="text"
          name="name"
          className="block w-full p-3 rounded-md border border-gray-200 bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#D7342A]/30 focus:border-[#D7342A] transition"
          placeholder="Product Name"
          defaultValue={product?.name}
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-800" htmlFor="price">
          Price:
        </label>
        <input
          id="price"
          type="number"
          step="0.01"
          min="0"
          name="price"
          className="block w-full p-3 rounded-md border border-gray-200 bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#D7342A]/30 focus:border-[#D7342A] transition"
          placeholder="Product Price"
          defaultValue={product?.price}
        />
      </div>

      <div className="space-y-2">
        <label
          className="text-sm font-semibold text-slate-800"
          htmlFor="categoryId"
        >
          Category:
        </label>
        <select
          className="block w-full p-3 rounded-md border border-gray-200 bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#D7342A]/30 focus:border-[#D7342A] transition"
          id="categoryId"
          name="categoryId"
          defaultValue={product?.categoryId}
        >
          <option value="">-- Select --</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <ImageUpload image={product?.image} />
    </>
  );
}
