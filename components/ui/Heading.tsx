import { ReactNode } from "react";

export default function Heading({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-xl sm:text-2xl font-bold text-[#201C1A] mt-2 mb-5 sm:mt-4 sm:mb-8">
      {children}
    </h2>
  );
}
