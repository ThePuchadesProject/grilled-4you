import { completeOrder } from "@/actions/complete-order-action";
import { OrderWithProducts } from "@/src/types";
import { formatCurrency } from "@/src/utils";

type OrderCardProps = {
  order: OrderWithProducts;
};

export default function OrderCard({ order }: OrderCardProps) {
  return (
    <section
      aria-labelledby="summary-heading"
      className="rounded-lg bg-white border border-gray-200 shadow-sm px-4 py-6 sm:p-6 flex flex-col justify-between space-y-4"
    >
      <div>
        <p className="text-xl sm:text-2xl font-medium text-gray-900">
          Customer: {order.name}
        </p>
        <p className="text-base sm:text-lg font-medium text-gray-900 mt-4">
          Ordered Products:
        </p>
        <dl className="mt-4 space-y-3">
          {order.orderProducts.map((product) => (
            <div
              key={product.id}
              className="flex items-center gap-3 border-t border-gray-200 pt-3"
            >
              <dt className="flex items-center text-sm text-gray-600">
                <span className="font-black">
                  ({product.quantity}) {""}
                </span>
              </dt>
              <dd className="text-sm font-medium text-gray-900">
                {product.product.name}
              </dd>
            </div>
          ))}
          <div className="flex items-center justify-between border-t border-gray-200 pt-3">
            <dt className="text-base font-medium text-gray-900">
              Total to Pay:
            </dt>
            <dd className="text-base font-bold text-gray-900">
              {formatCurrency(order.total)}
            </dd>
          </div>
        </dl>
      </div>

      <form action={completeOrder}>
        <input type="hidden" value={order.id} name="order_id" />
        <input
          type="submit"
          className="bg-[#D7342A] hover:bg-[#AE261E] text-white w-full mt-2 p-3 uppercase font-bold cursor-pointer rounded"
          value="Mark Order as Completed"
        />
      </form>
    </section>
  );
}
