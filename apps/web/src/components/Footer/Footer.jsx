import { Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative bg-white border-t border-emerald-200 py-12 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/30">
                <Sparkles size={20} className="text-white" />
              </div>
              <div className="font-bold text-2xl bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 bg-clip-text text-transparent">
                SaleBytes
              </div>
            </div>
            <p className="text-gray-600">
              Transforming businesses through innovative digital solutions.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-gray-900">Services</h4>
            <ul className="space-y-2 text-gray-600">
              <li>
                <a
                  href="#services"
                  className="hover:text-emerald-600 transition-colors"
                >
                  Web Development
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-emerald-600 transition-colors"
                >
                  App Development
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-emerald-600 transition-colors"
                >
                  Graphic Design
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-emerald-600 transition-colors"
                >
                  SEO Optimization
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-emerald-600 transition-colors"
                >
                  Digital Ads
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-gray-900">Company</h4>
            <ul className="space-y-2 text-gray-600">
              <li>
                <a
                  href="#about"
                  className="hover:text-emerald-600 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-emerald-600 transition-colors"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-emerald-600 transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-emerald-600 transition-colors"
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-gray-900">Connect</h4>
            <ul className="space-y-2 text-gray-600">
              <li>
                <a
                  href="#"
                  className="hover:text-emerald-600 transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-emerald-600 transition-colors"
                >
                  Twitter
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-emerald-600 transition-colors"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-emerald-600 transition-colors"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-emerald-200 mt-8 pt-8 text-center text-gray-600">
          <p>&copy; 2026 SaleBytes. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
