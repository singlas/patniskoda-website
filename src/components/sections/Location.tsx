export default function Location() {
  return (
    <section id="location" className="bg-gray-50 px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-bold text-dark sm:text-4xl">
          Visit Our Showroom
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-gray-600">
          We&apos;re conveniently located in Hingna MIDC, Nagpur. Drop by for a
          test drive or service appointment.
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Address card */}
          <div className="flex flex-col justify-center rounded-xl bg-white p-8 shadow-sm">
            <h3 className="text-xl font-bold text-dark">Patni Skoda</h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">
              Plot No C-9, Hingna MIDC Industrial Estate,
              <br />
              Nagpur, Maharashtra 440016
            </p>

            <div className="mt-6 space-y-3">
              <a
                href="tel:7378400090"
                className="flex items-center gap-3 text-sm font-medium text-dark hover:text-skoda-green"
              >
                <svg
                  className="h-5 w-5 text-skoda-green"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                7378400090
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61556540752069"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm font-medium text-dark hover:text-skoda-green"
              >
                <svg
                  className="h-5 w-5 text-skoda-green"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                Follow us on Facebook
              </a>
            </div>
          </div>

          {/* Google Maps embed */}
          <div className="overflow-hidden rounded-xl shadow-sm">
            <iframe
              title="Patni Skoda Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3722.5!2d79.0!3d21.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sPlot+C-9+Hingna+MIDC+Nagpur!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
