import Container from "./Container";
import Button from "./Button";

export default function CallToActionSection() {
  return (
    <section className="bg-[#F6F8FB] py-10 md:py-20 lg:py-[120px]">
      <Container>
        <div className="mx-auto flex max-w-[1240px] flex-col items-center gap-8 text-center">

          <h2
            className="
              font-[Radio_Canada_Big]
              font-medium
              leading-[100%]
              tracking-[-0.03em]
              text-black
              text-[24px]
              md:text-[32px]
              lg:text-[40px]
            "
          >
            Ready to operationalize your sustainability goals?
          </h2>

          <Button href="#" variant="primary">
            Request a demo
          </Button>

        </div>
      </Container>
    </section>
  );
}