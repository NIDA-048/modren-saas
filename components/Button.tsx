import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "secondary";
  className?: string;
}

export default function Button({
  children,
  href,
  variant = "primary",
  className ="",
}: ButtonProps) {
  const baseStyles =
  "inline-flex items-center justify-center rounded-[4px] bg-black px-6 py-4 text-[15px] font-medium text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-black";

  const variants = {
    primary: "bg-black text-white hover:bg-neutral-800",
    secondary: "bg-black text-white hover:bg-neutral-800",
  };

  return (
    <Link href={href} className={`${baseStyles} ${variants[variant]} ${className}`}>
      <span
        className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-white"
        aria-hidden="true"
      />
      <span>{children}</span>
    </Link>
  );
}