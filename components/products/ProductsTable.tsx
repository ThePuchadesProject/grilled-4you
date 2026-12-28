import { ProductsWithCategory } from "@/app/admin/products/page";
import { formatCurrency } from "@/src/utils";
import Link from "next/link";
import DeleteProductButton from "./DeleteProductButton";

type ProductTableProps = {
  products: ProductsWithCategory;
};

export default function ProductTable({ products }: ProductTableProps) {
  return (
    <div className="mt-6 md:mt-8">
      {/* Vista de tarjetas en móvil para evitar scroll horizontal en la tabla */}
      <div className="grid grid-cols-1 gap-3 sm:hidden">
        {products.map((product) => (
          <div
            key={product.id}
            className="rounded-lg bg-white p-4 shadow-sm border border-gray-200 space-y-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-gray-900">
                  {product.name}
                </h3>
                <span className="mt-1 inline-block rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">
                  {product.category.name}
                </span>
              </div>
              <p className="text-lg font-black text-[#D7342A] whitespace-nowrap">
                {formatCurrency(product.price)}
              </p>
            </div>

            <div className="flex items-center justify-end gap-5 border-t border-gray-100 pt-3 text-sm font-semibold">
              <Link
                href={`/admin/products/${product.id}/edit`}
                className="text-indigo-600 hover:text-indigo-800"
              >
                Edit <span className="sr-only">, {product.name}</span>
              </Link>
              <DeleteProductButton id={product.id} name={product.name} />
            </div>
          </div>
        ))}
      </div>

      {/* Vista de tabla en tablet y escritorio */}
      <div className="hidden sm:block overflow-x-auto bg-white rounded-lg shadow-sm border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th
                scope="col"
                className="py-3.5 pl-6 pr-3 text-left text-xs font-bold uppercase tracking-wider text-gray-600"
              >
                Product
              </th>
              <th
                scope="col"
                className="px-4 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-gray-600"
              >
                Price
              </th>
              <th
                scope="col"
                className="px-4 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-gray-600"
              >
                Category
              </th>
              <th scope="col" className="relative py-3.5 pl-3 pr-6">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                <td className="whitespace-nowrap py-4 pl-6 pr-3 text-sm font-semibold text-gray-900">
                  {product.name}
                </td>
                <td className="whitespace-nowrap px-4 py-4 text-sm font-bold text-[#201C1A]">
                  {formatCurrency(product.price)}
                </td>
                <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-600">
                  <span className="inline-block rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">
                    {product.category.name}
                  </span>
                </td>
                <td className="relative whitespace-nowrap py-4 pl-3 pr-6 text-right text-sm font-medium">
                  <div className="flex items-center justify-end gap-5">
                    <Link
                      href={`/admin/products/${product.id}/edit`}
                      className="text-indigo-600 hover:text-indigo-800"
                    >
                      Edit <span className="sr-only">, {product.name}</span>
                    </Link>
                    <DeleteProductButton id={product.id} name={product.name} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
