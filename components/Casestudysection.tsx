import Image from "next/image";
import Container from "./Container";
import Button from "./Button";

export default function CaseStudySection() {
  return (
    <section className="py-20">
      <Container>
        <div className="mx-auto max-w-[1120px] rounded-[32px] bg-[#F6F6F3] p-6 md:p-8 lg:p-10 overflow-hidden">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 overflow-hidden">
            {/* Left Image */}
            <div>
              <Image
                src="/images/case-study.png"
                alt="Case Study"
                width={560}
                height={360}
                className="h-full w-full rounded-[24px] object-cover"
              />
            </div>

            {/* Right Content */}
            <div className=" flex flex-col justify-center max-w-full md:max-w-[460px] min-w-0">
              <h2 className="mb-5 text-[24px] font-bold leading-tight[1.2] text-black sm:text[28px] md:text-[30px] break-words">
                Why Acme Inc chose Aetherfield
              </h2>

              <p className="mb-8 text-[18px] leading-8 text-black">
                With fragmented data and growing reporting pressure,
                Acme turned to Aetherfield to streamline their ESG
                workflows. The result? Faster decisions, fewer
                spreadsheets, and 34% more coverage.
              </p>

              <Button  
              href = "#"
              variant="primary">
                Read case study
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}