import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutValuesSection from "@/components/AboutValuesSection";
export default function AboutPage() {
  return (
    <>
     <div className="absolute top-0 left-0 w-full z-50">
      <Navbar />
</div>
      <main>
       


        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2  items-center ">

          <div className="h-screen">
            <Image
              src="/images/about-hero.png"
              alt="About"
              width={900}
              height={1000}
              className="w-full h-full object-cover"
            />
          </div>


          <div className="flex flex-col justify-center h-full px-6 md:px-10 lg:px-16">

            <p className="text-gray-400 mb-6">
              Our mission
            </p>

            <h1 className="text-5xl md:text-3xl font-bold leading-tight">
              Climate action starts with better information. We help organizations turn complex data into measurable, meaningful change.
            </h1>

            <div className="mt-8">
  <button className="inline-flex items-center gap-3 bg-black text-white px-6 py-3 border border-black font-medium">

    <span className="text-lg leading-none">•</span>

    <span>Meet the team</span>

  </button>
</div>
          </div>

        </section>

<AboutValuesSection />



        {/* Founder Story */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-32 items-center">


          <Image
            src="/images/girl.png"
            alt="Founder"
            width={700}
            height={700}
            className="w-full object-cover"
          />


          
           <div className="flex items-center justify-center px-8 md:px-12 lg:px-20">
  <div className="max-w-[520px]">
    <p className="text-gray-400">Founder’s Story</p>

    <h2 className="mt-3 text-3xl font-bold">
      Eunji Park
    </h2>

    <p className="mt-8 text-base leading-8 text-black">
      Eunji founded Aetherfield with one goal: to help companies take climate action without waiting for a perfect plan. With a background in environmental systems and software design, she’s spent the past decade building tools that turn impact goals into real-world outcomes. She still insists on biking to every investor meeting.

    </p>
  </div>
</div>
</section>

{/* Meet the Team */}

<section className="bg-[#F6F7F3] py-24 mt-24">
  <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">

    <h2 className="text-4xl md:text-5xl font-bold mb-14">
      Meet the team
    </h2>

    {/* Table Headings */}
    <div className="hidden md:grid grid-cols-3 border-b border-gray-300 pb-4 text-sm text-gray-500">
      <p>Name</p>
      <p>Title</p>
      <p className="text-right">Contact</p>
    </div>

    {[
      ["Eunji Park","Founder","e.park@aetherfield.com"],
      ["Al Gorithm","Senior Systems Architect","a.gorithm@aetherfield.com"],
      ["Cassandra Query","Head of Data Platforms","c.query@aetherfield.com"],
      ["Sue Logic","Principal Software Engineer","s.logic@aetherfield.com"],
      ["Dash Bordman","Product Manager","d.bordman@aetherfield.com"],
      ["Greta Watt","Director of Climate Strategy","g.watt@aetherfield.com"],
      ["Gail Force","Environmental Risk Analyst","g.force@aetherfield.com"],
      ["Polly Nation","UX Designer","p.nation@aetherfield.com"],
      ["Will O'Watt","Clean Energy Solutions Manager","w.owatt@aetherfield.com"],
      ["Lana Terra","Earth Systems Research","l.terra@aetherfield.com"],
      ["Ella Vation","Earth Systems Researcher","e.vation@aetherfield.com"],
      ["Phil Scope","Lifecycle Assessment Lead","p.scope@aetherfield.com"],
    ].map(([name,title,email]) => (

      <div
        key={email}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6 border-b border-gray-300"
      >

        <div>
          <p className="md:hidden text-xs uppercase text-gray-400 mb-2">
            Name
          </p>
          <p className="text-lg font-semibold">
            {name}
          </p>
        </div>

        <div>
          <p className="md:hidden text-xs uppercase text-gray-400 mb-2">
            Title
          </p>
          <p className="text-[17px]">
            {title}
          </p>
        </div>

        <div>
          <p className="md:hidden text-xs uppercase text-gray-400 mb-2">
            Contact
          </p>
          <a
            href={`mailto:${email}`}
            className="underline block md:text-right text-[17px]"
          >
            {email}
          </a>
        </div>

      </div>

    ))}

  </div>
</section>




{/* Hiring Section */}

<section className="py-24 text-center">

  <h2 className="text-3xl md:text-5xl font-bold">
    We're hiring! Want to join the team?
  </h2>


  <button className="mt-10 bg-black text-white px-10 py-4">
    View open roles
  </button>


</section>


      </main>


      <Footer />
    </>
  );
}