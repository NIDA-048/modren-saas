import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RecentArticles from "@/components/RecentArticles";

export default function ClimateArticle() {
  return (
    <>
      <Navbar />

      <main className="px-4 md:px-6 lg:px-12 pt-24">

        {/* Top Meta */}
        <div className="flex justify-center gap-4 text-gray-500 text-sm mb-8">
          <span>Insights</span>
          <span>•</span>
          <span>4 min</span>
        </div>


        {/* Heading */}
       <h1 className="text-center text-5xl md:text-5xl font-semibold max-w-3xl mx-auto mb-12 leading-tight">
  How to Build a Climate-Ready
  <br />
  Data Stack
</h1>


        {/* Image */}
        <Image
          src="/images/build-hero.png"
          alt="Climate ready data stack"
          width={1400}
          height={700}
          className="w-full object-cover"
        />


        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-14 mt-16">


          {/* Left */}
          <aside>

            <p className="text-gray-400">
              Published
            </p>

            <p className="font-bold mt-1">
              May 7, 2028
            </p>


            <div className="mt-8">

              <p className="text-gray-400">
                Author
              </p>

              <p className="font-bold">
                Lana Terra
              </p>

            </div>

          </aside>



          {/* Right */}
          <article className="max-w-4xl">

            <p className="text-gray-700 text-lg leading-8 mb-14">
              Climate action is only as strong as the data that informs it.
              But most data stacks weren’t designed with emissions, supply
              chains, or climate modeling in mind. Teams are often stuck
              retrofitting existing systems or relying on brittle workarounds
              to generate insights. It’s time to rethink our infrastructure—
              starting with the foundation.
            </p>


            <ArticleSection
              title="Built for Another Era"
              text="Most data infrastructures were built to optimize for sales, user growth, or cost—not carbon. This creates friction when sustainability teams try to source emissions data from systems that weren’t designed to capture it."
            />


            <ArticleSection
              title="Bridging the Gaps"
              text="Emissions data lives everywhere—and nowhere. From procurement software to building sensors, critical signals are often siloed across vendors, formats, or departments."
            />


            <ArticleSection
              title="Stack With Strategy"
              text="A modern climate stack isn’t just a bundle of tools—it’s an integrated system that mirrors how your business actually operates."
            />


            <ArticleSection
              title="Bake in Flexibility"
              text="Regulatory frameworks, emissions factors, and supplier data are constantly evolving. Your data stack should too."
            />


            <ArticleSection
              title="From Stack to Story"
              text="A climate-ready stack enables teams to monitor progress, identify trade-offs, and make informed decisions at speed."
            />


          </article>

        </div>



        {/* Recent */}
        <section className="mt-32 mb-20 bg-[#F7F7F5] py-16 px-4 md:px-8 lg:px-12 ">

          <h2 className="text-3xl md:text-4xl font-bold mb-10">
            Recent Articles
          </h2>

          <RecentArticles />

        </section>


      </main>


      <Footer />
    </>
  );
}



function ArticleSection({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <section className="mb-14">

      <h2 className="text-2xl font-semibold mb-5">
        {title}
      </h2>

      <p className="text-gray-700 text-lg leading-8">
        {text}
      </p>

    </section>
  );
}