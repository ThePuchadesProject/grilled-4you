"use client";
import { useRouter } from "next/navigation";

export default function GoBackButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="bg-[#FFB31A] w-full lg:w-auto text-xl px-10 py-3 text-center font-bold cursor-pointer"
    >
      Return
    </button>
  );
}
