import { motion } from "motion/react";
import { Zap, ArrowRight, Code2, Rocket, Palette } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-100 to-green-100 border border-emerald-300 rounded-full mb-6"
              animate={{
                boxShadow: [
                  "0 0 20px rgba(16, 185, 129, 0.3)",
                  "0 0 40px rgba(5, 150, 105, 0.4)",
                  "0 0 20px rgba(16, 185, 129, 0.3)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Zap size={16} className="text-emerald-600" />
              <span className="text-sm text-emerald-700 font-medium">
                Leading Digital Agency
              </span>
            </motion.div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-gray-900">
              Transform Your
              <span className="block bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 bg-clip-text text-transparent">
                Digital Presence
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Expert web & app development, graphic design, SEO optimization,
              and performance marketing to accelerate your business growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a
                href="#contact"
                className="group bg-gradient-to-r from-emerald-500 to-green-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl hover:shadow-emerald-500/50 transition-all flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Your Project
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </motion.a>
              <motion.a
                href="#services"
                className="border-2 border-emerald-500 text-emerald-600 px-8 py-4 rounded-full font-semibold hover:bg-emerald-50 hover:border-emerald-600 transition-all text-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Services
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-emerald-100/60 to-green-100/60 backdrop-blur-sm border border-emerald-200 rounded-3xl p-8 shadow-2xl shadow-emerald-500/10">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 space-y-4 shadow-lg">
                {/* Code Header */}
                <div className="flex items-center gap-3 border-b border-emerald-100 pb-3">
                  <motion.div
                    className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/30"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    <Code2 className="text-white" size={24} />
                  </motion.div>
                  <div className="flex-1">
                    <div className="text-xs text-emerald-600 font-mono mb-1">
                      App.jsx
                    </div>
                    <div className="h-2 bg-gradient-to-r from-emerald-500 to-green-500 rounded w-2/3"></div>
                  </div>
                </div>

                {/* Code Lines with syntax highlighting */}
                <div className="space-y-2 font-mono text-sm">
                  <motion.div
                    className="flex items-center gap-2"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <span className="text-emerald-500">const</span>
                    <span className="text-gray-700">SaleBytes</span>
                    <span className="text-gray-500">=</span>
                    <span className="text-teal-600">() =&gt; {"{"}</span>
                  </motion.div>
                  <motion.div
                    className="flex items-center gap-2 ml-4"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
                  >
                    <span className="text-emerald-500">return</span>
                    <span className="text-gray-500">&lt;</span>
                    <span className="text-blue-600">Innovation</span>
                    <span className="text-gray-500">/&gt;</span>
                  </motion.div>
                  <motion.div
                    className="text-teal-600"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
                  >
                    {"}"}
                  </motion.div>
                </div>

                {/* Visual Cards */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <motion.div
                    className="h-20 bg-gradient-to-br from-emerald-100 to-green-100 rounded-lg border-2 border-emerald-300 flex items-center justify-center"
                    whileHover={{ scale: 1.05 }}
                  >
                    <Code2 className="text-emerald-600" size={32} />
                  </motion.div>
                  <motion.div
                    className="h-20 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-lg border-2 border-teal-300 flex items-center justify-center"
                    whileHover={{ scale: 1.05 }}
                  >
                    <Palette className="text-teal-600" size={32} />
                  </motion.div>
                </div>
              </div>

              {/* Floating Rocket with Code Symbol */}
              <motion.div
                className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex flex-col items-center justify-center shadow-xl shadow-emerald-500/40"
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
              >
                <Rocket className="text-white" size={28} />
                <div className="text-[8px] text-white/80 font-mono mt-1">
                  &lt;/&gt;
                </div>
              </motion.div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-lime-300 to-emerald-400 rounded-full blur-3xl opacity-60"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-gradient-to-br from-emerald-300 to-teal-400 rounded-full blur-3xl opacity-60"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
