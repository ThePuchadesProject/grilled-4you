import Logo from "../ui/Logo";
import AdminRoute from "./AdminRoute";

const adminNavigation = [
  { url: "/admin/orders", text: "Orders", blank: false },
  { url: "/admin/products", text: "Products", blank: false },
  { url: "/order/drinks", text: "View Kiosk", blank: true },
];

export default function AdminSidebar() {
  return (
    <>
      <Logo variant="light" />
      <div className="md:space-y-3">
        <p className="hidden md:block mt-4 md:mt-6 uppercase font-bold text-sm text-gray-600 text-center">
          Navigation
        </p>
        <nav className="flex md:flex-col overflow-x-auto md:overflow-x-visible border-t md:border-t-0 border-gray-200">
          {adminNavigation.map((link) => (
            <AdminRoute key={link.url} link={link} />
          ))}
        </nav>
      </div>
    </>
  );
}
