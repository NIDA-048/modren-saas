import Image from "next/image";
import Link from "next/link";
import Container from "./Container";
import { navigationItems } from "@/lib/navigation";

export default function Navbar() {
  return (
    <header className="w-full bg-transparent">
      <div className="w-full px-8 lg:px-10 xl:px-12 pt-5">
        <nav className="flex h-[64px] items-center justify-between">
          <Link href="/" className="shrink-0">
            <Image
              src="/logo.png"
              alt="Aetherfield"
              width={150}
              height={32}
              priority
              className="h-7 w-auto"
            />
          </Link>

          <div className="hidden items-center gap-5 md:flex lg:gap-6">
            {navigationItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[15px] font-bold text-black transition hover:opacity-70"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="#"
              className="text-[15px] font-bold text-black transition hover:opacity-70"
            >
              Get started →
            </Link>
          </div>

          <button
            type="button"
            className="text-[28px] leading-none text-black md:hidden"
            aria-label="Open menu"
          >
            +
          </button>
        </nav>
      </div>
    </header>
  );
}