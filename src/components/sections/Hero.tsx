export default function Hero() {
  return (
    <section className="relative flex min-h-[520px] items-center justify-center bg-gradient-to-br from-dark via-[#1b3a0a] to-skoda-green px-4 py-24 text-center text-white">
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 mx-auto max-w-3xl">
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          Your Trusted Skoda Dealer in Nagpur
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-gray-200 sm:text-xl">
          Authorized dealership offering the complete Skoda range, genuine
          service, easy finance, and hassle-free test drives.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#contact"
            className="rounded-full bg-skoda-green px-8 py-3 text-base font-semibold text-white shadow-lg transition-colors hover:bg-skoda-green-dark"
          >
            Book a Test Drive
          </a>
          <a
            href="#models"
            className="rounded-full border-2 border-white px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-white hover:text-dark"
          >
            Explore Models
          </a>
        </div>
      </div>
    </section>
  );
}
