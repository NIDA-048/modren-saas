import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const jobs = [
  {
    title: "UX Designer",
    type: "Contract",
    location: "San Francisco, CA",
    description:
      "Shape the tools that drive climate intelligence. You'll lead cross-functional teams to build thoughtful, scalable solutions for sustainability-forward organizations.",
    button: "View role",
    dashed: false,
  },
  {
    title: "Data Scientist",
    type: "Full-time",
    location: "Denver, CO",
    description:
      "Help build the intelligence layer for climate action. You'll turn complex sustainability data into clear, actionable insights for enterprise teams.",
    button: "View role",
    dashed: false,
  },
  {
    title: "Product Manager",
    type: "Part-time",
    location: "Seattle, WA",
    description:
      "Shape the tools that drive climate intelligence. You'll lead cross-functional teams to build thoughtful, scalable solutions for sustainability-forward organizations.",
    button: "View role",
    dashed: false,
  },
  {
    title: "Open application",
    type: "Full-time",
    location: "Denver, CO",
    description:
      "Don't see your role available? Apply for an open application!",
    button: "Apply now",
    dashed: true,
  },
];

export default function CareersPage() {
  return (
    <>
      {/* Navbar */}
      <div className="absolute top-0 left-0 w-full z-50">
        <Navbar />
      </div>

      {/* Hero */}
      <main
        className="min-h-screen bg-cover bg-center pt-36 pb-24 px-5"
        style={{
          backgroundImage: "url('/images/gradient-background.png')",
        }}
      >
        <div className="max-w-5xl mx-auto">

          {/* Heading */}

          <h1 className="text-center text-black font-semibold leading-none text-5xl md:text-7xl">
            Careers at
            <br />
            Aetherfield
          </h1>

          {/* Cards */}

          <div className="mt-20 space-y-6">
  {jobs.map((job) => (
    <div
      key={job.title}
      className={`rounded-[28px] bg-white p-8 md:p-10 ${
        job.dashed
          ? "border-2 border-dashed border-gray-300"
          : ""
      }`}
    >
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-8">

        {/* Left Content */}
        <div className="flex-1">

          <h2 className="text-2xl font-bold text-black">
            {job.title}
          </h2>

          <p className="mt-3 text-sm text-gray-500">
            {job.type}
            <span className="mx-3">•</span>
            {job.location}
          </p>

          <p className="mt-8 text-[17px] leading-8 text-black max-w-3xl">
            {job.description}
          </p>

        </div>

        {/* Right Button */}
        <div className="md:flex-shrink-0">
          <button className="inline-flex items-center gap-3 bg-black text-white border border-black px-6 py-3 whitespace-nowrap hover:bg-white hover:text-black transition">

            <span>•</span>

            <span>{job.button}</span>

          </button>
        </div>

      </div>
    </div>
  ))}
</div>
        </div>
      </main>

      <Footer />
    </>
  );
}