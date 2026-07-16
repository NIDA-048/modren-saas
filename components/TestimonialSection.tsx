import Image from "next/image";
import Container from "./Container";

export default function TestimonialSection() {
  return (
    <section className="py-10 md:py-20">
      <Container>
        <div className="mx-auto max-w-[1240px]">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">

            {/* Image */}
            <div className="w-full">
              <Image
                src="/images/testimonial.png"
                alt="Testimonial"
                width={612}
                height={700}
                className="w-full h-[383px] object-cover md:h-[700px]"
              />
            </div>

            {/* Content */}
            <div className="flex flex-col justify-center px-0 md:px-[60px] lg:px-[105px]">

              {/* Quote Icon */}
              <div className="mb-6">
  <Image
    src="/images/quote.png"
    alt="Quote"
    width={24}
    height={20}
    className="w-6 h-5"
  />
</div>

              {/* Quote */}
              <h2
                className="
                  font-[Radio_Canada_Big]
                  text-[24px]
                  leading-none
                  tracking-[-0.03em]
                  text-black
                  md:text-[32px]
                  lg:text-[40px]
                "
              >
                We finally moved past spreadsheets and guesswork.
                <br />
                Now we have real data to guide real decisions.
              </h2>

              <div className="mt-6 md:mt-10 lg:mt-14">

                <h3
                  className="
                    font-[Radio_Canada_Big]
                    text-[20px]
                    font-medium
                    tracking-[-0.02em]
                    text-black
                  "
                >
                  Elliot Williams
                </h3>

                <p
                  className="
                    mt-2
                    font-[Source_Serif_Pro]
                    text-[18px]
                    leading-[120%]
                    tracking-[-0.03em]
                    text-[#6C6C6C]
                    md:text-[20px]
                  "
                >
                  Head of Sustainability, Flux Materials
                </p>

              </div>

            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}