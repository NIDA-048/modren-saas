import Image from "next/image";
import Container from "./Container";
import Button from "./Button";

export default function HeroSection() {
  return (
    <section className="pb-10 md:pb-14 lg:pb-16">
      <Container className="pt-12 text-center md:pt-14 lg:pt-16">
        <div className="mx-auto max-w-[820px]">
          <h1 className="font-serif text-[46px] font-normal leading-[0.95] tracking-[-0.04em] text-black md:text-[62px] lg:text-[78px]">
            Sustainability insights,
            <br />
            built for business
          </h1>

          <p className="mx-auto mt-6 max-w-[720px] text-[12x] leading-[1.5] text-black md:text-[18px]">
            Track impact, reduce emissions, and accelerate progress—with clarity and confidence.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button href="/">Request a demo</Button>
            <Button href="/" variant="secondary">
              Explore the platform
            </Button>
          </div>

          <div className="mt-14 md:mt-16">
            <Image
              src="/images/hero-dashboard.png"
              alt="Dashboard preview"
              width={1200}
              height={760}
              priority
              className="h-auto w-full rounded-[22px] border border-[#55606b]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}