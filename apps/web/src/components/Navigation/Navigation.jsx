import { useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-white/80 backdrop-blur-xl z-50 border-b border-emerald-200/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-3">
            {/* Logo */}
            <motion.div
              className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/30"
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
            >
              <Sparkles size={20} className="text-white" />
            </motion.div>
            <div className="font-bold text-2xl bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 bg-clip-text text-transparent">
              SaleBytes
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <a
              href="#services"
              className="text-gray-700 hover:text-emerald-600 transition-colors font-medium"
            >
              Services
            </a>
            <a
              href="#about"
              className="text-gray-700 hover:text-emerald-600 transition-colors font-medium"
            >
              About
            </a>
            <a
              href="#contact"
              className="text-gray-700 hover:text-emerald-600 transition-colors font-medium"
            >
              Contact
            </a>
          </div>

          <a
            href="#contact"
            className="hidden md:block bg-gradient-to-r from-emerald-500 to-green-600 text-white px-6 py-2 rounded-full hover:shadow-lg hover:shadow-emerald-500/50 hover:scale-105 transition-all font-medium"
          >
            Get Started
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-900"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-emerald-200/50">
          <div className="px-4 py-4 space-y-3">
            <a
              href="#services"
              className="block text-gray-700 hover:text-emerald-600 font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Services
            </a>
            <a
              href="#about"
              className="block text-gray-700 hover:text-emerald-600 font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </a>
            <a
              href="#contact"
              className="block text-gray-700 hover:text-emerald-600 font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </a>
            <a
              href="#contact"
              className="block bg-gradient-to-r from-emerald-500 to-green-600 text-white px-6 py-2 rounded-full text-center font-medium"
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
