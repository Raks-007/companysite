import { motion } from "motion/react";

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
              Why Choose SaleBytes?
            </h2>
            <p className="text-xl text-gray-700 mb-6">
              We're a team of passionate developers, designers, and digital
              marketers dedicated to delivering exceptional results for our
              clients.
            </p>
            <p className="text-gray-600 mb-8">
              With years of experience in web development, mobile apps, graphic
              design, and digital marketing, we understand what it takes to
              create solutions that not only look great but drive real business
              growth. Our data-driven approach ensures every project is
              optimized for success.
            </p>
            <div className="grid grid-cols-3 gap-6">
              <motion.div whileHover={{ scale: 1.1 }} className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
                  100+
                </div>
                <div className="text-gray-500">Projects</div>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }} className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                  50+
                </div>
                <div className="text-gray-500">Clients</div>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }} className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-lime-600 to-emerald-600 bg-clip-text text-transparent">
                  5+
                </div>
                <div className="text-gray-500">Years</div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <motion.div
                className="bg-gradient-to-br from-emerald-500 to-green-600 p-6 rounded-2xl border border-emerald-400 shadow-xl shadow-emerald-500/20"
                whileHover={{ scale: 1.05, rotate: 2 }}
              >
                <div className="text-3xl font-bold mb-2 text-white">98%</div>
                <div className="text-emerald-50">Client Satisfaction</div>
              </motion.div>
              <motion.div
                className="bg-gradient-to-br from-teal-500 to-cyan-600 p-6 rounded-2xl border border-teal-400 shadow-xl shadow-teal-500/20"
                whileHover={{ scale: 1.05, rotate: -2 }}
              >
                <div className="text-3xl font-bold mb-2 text-white">24/7</div>
                <div className="text-teal-50">Support</div>
              </motion.div>
            </div>
            <div className="space-y-4 mt-8">
              <motion.div
                className="bg-gradient-to-br from-lime-500 to-emerald-600 p-6 rounded-2xl border border-lime-400 shadow-xl shadow-lime-500/20"
                whileHover={{ scale: 1.05, rotate: -2 }}
              >
                <div className="text-3xl font-bold mb-2 text-white">Fast</div>
                <div className="text-lime-50">Delivery</div>
              </motion.div>
              <motion.div
                className="bg-gradient-to-br from-green-500 to-teal-600 p-6 rounded-2xl border border-green-400 shadow-xl shadow-green-500/20"
                whileHover={{ scale: 1.05, rotate: 2 }}
              >
                <div className="text-3xl font-bold mb-2 text-white">ROI</div>
                <div className="text-green-50">Focused</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
