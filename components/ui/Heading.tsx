import { ReactNode } from "react";

export default function Heading({ children }: { children: ReactNode }) {
  return <h2 className="text-2xl mt-4 mb-8">{children}</h2>;
}
