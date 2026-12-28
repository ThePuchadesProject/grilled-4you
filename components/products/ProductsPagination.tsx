import Link from "next/link";

type ProductsPaginationProps = {
  page: number;
  totalPages: number;
};
export default function ProductsPagination({
  page,
  totalPages,
}: ProductsPaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <>
      <nav className="flex flex-wrap justify-center gap-y-2 py-8 sm:py-10">
        {page > 1 && (
          <Link
            href={`/admin/products?page=${page - 1}`}
            className="bg-white hover:bg-gray-50 px-4 py-2 text-sm text-gray-900 ring-1 ring-inset ring-gray-300 rounded-l-md transition-colors focus:z-20 focus:outline-offset-0"
          >
            &laquo;
          </Link>
        )}

        {pages.map((currentPage) => (
          <Link
            key={currentPage}
            href={`/admin/products?page=${currentPage}`}
            className={`${
              page === currentPage
                ? "bg-[#FFB31A] text-[#201C1A] font-bold"
                : "bg-white hover:bg-gray-50 text-gray-900"
            } px-4 py-2 text-sm ring-1 ring-inset ring-gray-300 transition-colors focus:z-20 focus:outline-offset-0`}
          >
            {currentPage}
          </Link>
        ))}

        {page < totalPages && (
          <Link
            href={`/admin/products?page=${page + 1}`}
            className="bg-white hover:bg-gray-50 px-4 py-2 text-sm text-gray-900 ring-1 ring-inset ring-gray-300 rounded-r-md transition-colors focus:z-20 focus:outline-offset-0"
          >
            &raquo;
          </Link>
        )}
      </nav>
    </>
  );
}
