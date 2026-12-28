import MobileOrderShell from "@/components/order/MobileOrderShell";
import OrderSidebar from "@/components/order/OrderSidebar";
import OrderSummary from "@/components/order/OrderSummary";
import ToastNotification from "@/components/ui/ToastNotification";

export default function OrderLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <MobileOrderShell
      sidebar={<OrderSidebar />}
      summary={<OrderSummary />}
      notification={<ToastNotification />}
    >
      {children}
    </MobileOrderShell>
  );
}
