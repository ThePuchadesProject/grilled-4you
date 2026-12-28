import Image from "next/image";

type LogoProps = {
  variant?: "light" | "dark";
};

export default function Logo({ variant = "dark" }: LogoProps) {
  const src = variant === "light" ? "/logo.svg" : "/logo-dark.svg";

  return (
    <div className="flex justify-center py-3 px-4 md:py-5">
      <Image
        src={src}
        alt="Grilled 4you Logo"
        width={374}
        height={76}
        priority
        className="w-36 md:w-44 lg:w-48 h-auto"
      />
    </div>
  );
}
