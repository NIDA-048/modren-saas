import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#FFF546] w-full">
      <div className="mx-auto max-w-[1240px] px-5 p-5">

        {/* Header */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

          <div className="flex flex-wrap justify-center lg:justify-start gap-5">
            {["Product", "Journal", "About", "Careers", "Get started"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className="font-radio text-[18px] lg:text-[20px] font-medium tracking-[-0.02em] text-[#66640F]"
                >
                  {item}
                </a>
              )
            )}
          </div>

          <p className="text-center lg:text-right font-serif text-[18px] lg:text-[20px] tracking-[-0.03em] text-[#66640F]">
            © 2025 · All rights reserved
          </p>

        </div>

        {/* Footer Image */}
        <div className="mt-5 overflow-hidden rounded-[20px]">
          <Image
            src="/images/footer.png"
            alt="Footer"
            width={1240}
            height={280}
            className="w-full h-[120px] md:h-[220px] lg:h-[280px] object-cover"
          />
        </div>

        {/* Logo */}
        <div className="mt-5">
          <Image
            src="/images/footer-logo.png"
            alt="Aetherfield"
            width={1240}
            height={204}
            className="w-full h-auto"
          />
        </div>

      </div>
    </footer>
  );
}