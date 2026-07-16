import Image from "next/image";
import Container from "./Container";

const features = [
  {
    icon: "/icons/clarity.png",
    title: "Clarity drives action",
    description:
      "We believe better decisions start with better data—measured, visible, and trusted.",
  },
  {
    icon: "/icons/globe.png",
    title: "Sustainability is a systems problem",
    description:
      "We build tools that help teams connect the dots between operations, impact, and accountability.",
  },
  {
    icon: "/icons/arrow.png",
    title: "Progress over perfection",
    description:
      "We support real-world momentum—helping organizations move from ambition to measurable change.",
  },
];

export default function FeatureSection() {
  return (
    <section className="relative isolate overflow-hidden py-16 lg:py-24">
      {/* Background */}
      <Image
        src="/images/values-bg.jpg"
        alt="Values Background"
        fill
        priority
        className="absolute inset-0 object-cover"
  style={{ zIndex: -1 }}
/>

      <Container>
        {/* Heading */}
        <div className="mx-auto max-w-[820px] text-center">
          <h2 className="font-serif text-[46px] font-normal leading-[0.95] tracking-[-0.04em] text-black md:text-[62px] lg:text-[78px]">
            Built for clarity
            <br />
            Designed for action
          </h2>
        </div>

        {/* Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 xl:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-[24px] bg-white border border-gray-200 px-8 py-7 shadow-sm transition-all duration-300 hover:shadow-lg"
            >
              <Image
                src={feature.icon}
                alt={feature.title}
                width={44}
                height={44}
                className="mb-7 object-contain"
                unoptimized
              />

              <h3 className="mb-3 text-[24px] font-semibold leading-tight text-black">
                {feature.title}
              </h3>

              <p className="text-[18px] leading-8 text-black">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}