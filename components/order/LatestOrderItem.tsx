import { OrderWithProducts } from "@/src/types";

type LatestOrderItemProps = {
  order: OrderWithProducts;
};

export default function LatestOrderItem({ order }: LatestOrderItemProps) {
  return (
    <div className="bg-white border border-gray-200 shadow-sm p-5 space-y-4 rounded-lg">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xl sm:text-2xl font-bold text-[#201C1A] truncate">
          {order.name}
        </p>
        <span className="shrink-0 rounded-full bg-[#FFB31A] px-3 py-1 text-sm font-black text-[#201C1A]">
          #{order.id}
        </span>
      </div>

      <ul
        className="divide-y divide-gray-200 border-t border-gray-200 text-sm font-medium text-gray-600"
        role="list"
      >
        {order.orderProducts.map((product) => (
          <li key={product.id} className="flex py-3 text-base sm:text-lg">
            <p>
              <span className="font-black text-[#201C1A]">
                ({product.quantity}){" "}
              </span>
              {product.product.name}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
