export default function JournalCTA() {
  return (
    <section className="w-full bg-[#F5F5F2] py-24">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-black">
          Subscribe to Aetherfield Journal
        </h2>

        <div className="mt-10">
          <button className="inline-flex items-center gap-3 rounded-none bg-black px-8 py-4 text-base font-medium text-white">
            <span className="h-2 w-2 rounded-full bg-white"></span>
            <span>Sign up to Newsletter</span>
          </button>
        </div>
      </div>
    </section>
  );
}