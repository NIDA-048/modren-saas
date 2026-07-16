import Navbar from "@/components/Navbar";
import JournalHero from "@/components/JournalHero";
import JournalHeader from "@/components/JournalHeader";
import JournalCard from "@/components/JournalCard";
import JournalCTA from "@/components/JournalCTA";
import Footer from "@/components/Footer";
import Link from "next/link";

const articles = [
  {
    image: "/images/journal-1.png",
    title: "How to Build a Climate-Ready Data Stack",
    category: "Insights",
    time: "4 min",
    description:
      "A practical guide for sustainability teams on integrating emissions, waste, and energy data into modern workflows.",
  },
  {
    image: "/images/journal-2.png",
    title: "Sustainability Isn't a Side Project",
    category: "Strategy",
    time: "7 min",
    description:
      "Why climate goals belong in your core roadmap—not just in the annual ESG report.",
  },
  {
    image: "/images/journal-3.png",
    title: "Inside the Aetherfield Model",
    category: "Insights",
    time: "8 min",
    description:
      "Behind-the-scenes look at our platform logic, system architecture, and sustainability reasoning.",
  },
  {
    image: "/images/journal-4.png",
    title: "From Spreadsheets to Systems",
    category: "Reporting",
    time: "6 min",
    description:
      "Why legacy reporting tools aren't enough—and what the next generation looks like.",
  },
  {
    image: "/images/journal-5.png",
    title: "Carbon Data That Drives Action",
    category: "Climate",
    time: "5 min",
    description:
      "Collect meaningful sustainability metrics that help organizations make better decisions.",
  },
  {
    image: "/images/journal-6.png",
    title: "Building Better ESG Workflows",
    category: "Operations",
    time: "6 min",
    description:
      "Learn how modern companies automate ESG reporting and reduce manual effort.",
  },
];

export default function JournalPage() {
  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />

      <JournalHero />

      <JournalHeader />

      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="mb-12 text-center text-4xl font-semibold">
          Latest articles
        </h2>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {articles.map((article, index) => (
            <Link
              key={index}
              href={
                index === 0
                  ? "/journal/how-to-build-climate-ready-data-stack"
                  : "#"
              }
            >
              <JournalCard {...article} />
            </Link>
          ))}
        </div>
      </section>

      <JournalCTA />

      <Footer />
    </main>
  );
}