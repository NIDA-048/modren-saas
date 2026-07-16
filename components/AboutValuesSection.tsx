import Image from "next/image";
import Container from "./Container";

const values = [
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

export default function AboutValuesSection() {
  return (
    <section className="py-24 bg-white">
      <Container>
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-black">
            Our Values
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {values.map((value) => (
            <div
              key={value.title}
              className="rounded-3xl bg-[#F5F5F2] p-8"
            >
              <Image
                src={value.icon}
                alt={value.title}
                width={44}
                height={44}
                className="mb-6"
              />

              <h3 className="mb-4 text-2xl font-semibold text-black">
                {value.title}
              </h3>

              <p className="text-gray-700 leading-8">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}