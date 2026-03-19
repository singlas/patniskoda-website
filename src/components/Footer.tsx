export default function Footer() {
  return (
    <footer className="bg-dark px-4 py-10 text-gray-400">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="text-lg font-bold text-white">Patni Skoda</h3>
            <p className="mt-3 text-sm leading-relaxed">
              Plot No C-9, Hingna MIDC Industrial Estate,
              <br />
              Nagpur, Maharashtra 440016
            </p>
            <p className="mt-2 text-sm">GST: 27ABCFP7550M1ZR</p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white">Quick Links</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#models" className="hover:text-white">
                  New Cars
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white">
                  Book a Test Drive
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white">Connect</h3>
            <div className="mt-3 space-y-2 text-sm">
              <a
                href="tel:7378400090"
                className="block hover:text-white"
              >
                Phone: 7378400090
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61556540752069"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-white"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-700 pt-6 text-center text-xs">
          &copy; 2026 Patni Skoda. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
