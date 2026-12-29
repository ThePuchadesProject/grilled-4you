import Logo from "@/components/ui/Logo";
import {
  ClipboardDocumentListIcon,
  ShoppingBagIcon,
  TvIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";

const sections = [
  {
    title: "Order Kiosk",
    description:
      "Browse the menu by category, build your order, and send it straight to the kitchen.",
    href: "/order/drinks",
    cta: "Start Order",
    icon: ShoppingBagIcon,
    buttonClass: "bg-[#D7342A] hover:bg-[#AE261E] text-white",
  },
  {
    title: "Orders Ready",
    description:
      "Public pickup screen that refreshes automatically with the latest completed orders.",
    href: "/orders",
    cta: "View Screen",
    icon: TvIcon,
    buttonClass: "bg-[#FFB31A] hover:bg-[#e5a015] text-[#201C1A]",
  },
  {
    title: "Admin Panel",
    description:
      "Manage pending kitchen orders and create, edit, search, or delete menu products.",
    href: "/admin/orders",
    cta: "Open Admin",
    icon: ClipboardDocumentListIcon,
    buttonClass: "bg-[#201C1A] hover:bg-stone-800 text-white",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#EFEEEB] flex flex-col">
      <header className="bg-[#201C1A] text-white px-6 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <Logo variant="dark" />
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Fresh off the grill, ready when you are
          </h1>
          <p className="text-base sm:text-lg text-stone-300 max-w-2xl mx-auto">
            Choose where you want to go: place a new order at the kiosk, check
            the ready-to-pick-up screen, or manage the kitchen and menu.
          </p>
        </div>
      </header>

      <main className="flex-1 px-4 sm:px-6 py-10 sm:py-14">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <div
                key={section.href}
                className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[#EFEEEB] text-[#201C1A]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="text-xl font-bold text-[#201C1A]">
                    {section.title}
                  </h2>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {section.description}
                  </p>
                </div>

                <Link
                  href={section.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${section.buttonClass} block w-full text-center py-3 rounded-md font-bold uppercase text-sm transition-colors`}
                >
                  {section.cta}
                </Link>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
