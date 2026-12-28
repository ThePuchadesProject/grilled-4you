import ToastNotification from "@/components/ui/ToastNotification";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <div className="md:flex">
        <aside className="sticky top-0 z-30 md:static md:w-64 lg:w-72 md:shrink-0 md:h-screen md:overflow-y-auto bg-white shadow-md md:shadow-none">
          <AdminSidebar />
        </aside>

        <main className="md:flex-1 md:h-screen md:overflow-y-auto bg-gray-100 p-5 md:p-8">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>

      <ToastNotification />
    </>
  );
}
