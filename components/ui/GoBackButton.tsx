"use client";
import { useRouter } from "next/navigation";

export default function GoBackButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="bg-[#FFB31A] hover:bg-[#e5a015] text-[#201C1A] w-full sm:w-auto rounded-md text-base px-6 py-2.5 text-center font-bold transition-colors cursor-pointer"
    >
      Return
    </button>
  );
}
