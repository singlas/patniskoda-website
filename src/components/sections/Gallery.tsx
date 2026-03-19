const placeholders = [
  "Showroom Exterior",
  "Kushaq Display",
  "Service Center",
  "Customer Delivery",
  "Test Drive",
  "Parts Counter",
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-gray-50 px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-bold text-dark sm:text-4xl">
          Gallery
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-gray-600">
          A glimpse of Patni Skoda — our showroom, service center, and happy
          customers.
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {placeholders.map((label) => (
            <div
              key={label}
              className="flex h-52 items-center justify-center rounded-xl bg-gradient-to-br from-skoda-green/20 to-skoda-green/5 text-sm font-medium text-skoda-green"
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
