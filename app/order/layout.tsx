import MobileOrderShell from "@/components/order/MobileOrderShell";
import OrderSidebar from "@/components/order/OrderSidebar";
import OrderSummary from "@/components/order/OrderSummary";

export default function OrderLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <MobileOrderShell sidebar={<OrderSidebar />} summary={<OrderSummary />}>
      {children}
    </MobileOrderShell>
  );
}
