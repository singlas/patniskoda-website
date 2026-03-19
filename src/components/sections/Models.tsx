const models = [
  {
    name: "Kushaq",
    type: "Compact SUV",
    description:
      "Bold design meets agile performance. The Kushaq is Nagpur's favourite Skoda for a reason.",
  },
  {
    name: "Slavia",
    type: "Sedan",
    description:
      "Elegant styling, spacious cabin, and a drive that makes every journey memorable.",
  },
  {
    name: "Kodiaq",
    type: "Premium SUV",
    description:
      "Commanding presence with 7-seat versatility. Built for families who demand more.",
  },
  {
    name: "Superb",
    type: "Flagship Sedan",
    description:
      "Unmatched luxury and refinement. The Superb sets the standard in its class.",
  },
  {
    name: "Octavia",
    type: "Executive Sedan",
    description:
      "Performance meets sophistication. A driver's car with everyday practicality.",
  },
];

export default function Models() {
  return (
    <section id="models" className="bg-gray-50 px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-bold text-dark sm:text-4xl">
          Our Skoda Range
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-gray-600">
          Explore the complete lineup available at Patni Skoda, Nagpur.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {models.map((model) => (
            <div
              key={model.name}
              className="rounded-xl border-t-4 border-skoda-green bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              {/* Placeholder image area */}
              <div className="mb-4 flex h-40 items-center justify-center rounded-lg bg-gray-100 text-2xl font-bold text-gray-300">
                {model.name}
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-skoda-green">
                {model.type}
              </p>
              <h3 className="mt-1 text-xl font-bold text-dark">{model.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {model.description}
              </p>
              <a
                href="#contact"
                className="mt-4 inline-block rounded-full bg-skoda-green px-6 py-2 text-sm font-semibold text-white transition-colors hover:bg-skoda-green-dark"
              >
                Enquire Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
