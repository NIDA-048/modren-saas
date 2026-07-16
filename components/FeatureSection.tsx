import Image from "next/image";
import Container from "./Container";
import Button from "./Button";

const features = [
  {
    number: "001",
    title: "Track",
    description:
      "Collect sustainability data from across your business in one secure platform.",
  },
  {
    number: "002",
    title: "Model",
    description:
      "Forecast future performance and compare different sustainability strategies.",
  },
  {
    number: "003",
    title: "Report",
    description:
      "Generate accurate sustainability reports for stakeholders and compliance.",
  },
  {
    number: "004",
    title: "Act",
    description:
      "Turn insights into measurable actions that create long-term environmental impact.",
  },
];

export default function FeatureSection() {
  return (
    <section className="bg-white py-20 lg:py-28 overflow-hidden">
      <Container>
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-[900px]">
          <h2 className="text-center font-serif text-[38px] font-medium leading-[1.08] tracking-[-0.02em] text-black md:text-[50px] lg:text-[60px]">
            Everything you need to
            <br />
            measure, model, and act on
            <br />
            sustainability
          </h2>
        </div>

        {/* Content */}
        <div className="grid gap-12 lg:grid-cols-[560px_1fr] lg:items-stretch">
          {/* Left Image */}
          <div className="h-full">
  <Image
  src="/images/feature-card.png"
  alt="Feature"
  width={560}
  height={820}
  className="h-full w-full object-cover"
/>
</div>

          {/* Right Side */}
          <div className="flex h-full flex-col">
  <div className="flex-1">
    {features.map((item) => (
      <div
        key={item.number}
        className="border-t border-[#E5E5E5] py-5 last:border-b"
      >
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-[20px] font-semibold text-black">
            {item.title}
          </h3>

          <span className="text-[12px] tracking-[0.22em] text-gray-500">
            {item.number}
          </span>
        </div>

        <p className="text-[15px] leading-6 text-black">
          {item.description}
        </p>
      </div>
    ))}
  </div>
<div className="mt-8 w-full">
  <div className="w-full lg:w-auto">
    <Button
      href="/"
      className="flex w-full items-center justify-center lg:inline-flex lg:w-auto"
    >
      Explore the platform
    </Button>
  </div>
</div>
</div>
        </div>
      </Container>
    </section>
  );
}