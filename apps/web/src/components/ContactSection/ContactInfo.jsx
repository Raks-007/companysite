import { motion } from "motion/react";
import { Mail, Phone } from "lucide-react";

const contactItems = [
  {
    icon: Mail,
    title: "Email Us",
    info: "hello@salebytes.com",
    gradient: "from-emerald-500 to-green-600",
  },
  {
    icon: Phone,
    title: "Call Us",
    info: "+1 (555) 123-4567",
    gradient: "from-teal-500 to-cyan-600",
  },
];

export function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="space-y-6">
        {contactItems.map((item, index) => (
          <motion.div
            key={index}
            className="flex items-start gap-4"
            whileHover={{ x: 10 }}
          >
            <div
              className={`w-12 h-12 bg-gradient-to-br ${item.gradient} rounded-full flex items-center justify-center flex-shrink-0 shadow-lg`}
            >
              <item.icon className="text-white" size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
              <p className="text-gray-600">{item.info}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="mt-8 p-8 bg-gradient-to-br from-emerald-100 to-green-100 backdrop-blur-sm border border-emerald-200 rounded-2xl"
        whileHover={{ scale: 1.02 }}
      >
        <h3 className="text-2xl font-bold mb-4 text-gray-900">
          Ready to Start?
        </h3>
        <p className="mb-6 text-gray-700">
          Schedule a free consultation to discuss your project and see how we
          can help you achieve your goals.
        </p>
        <motion.button
          className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg hover:shadow-emerald-500/50 transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Book a Call
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
