import { motion } from "framer-motion";
import { FaCertificate } from "react-icons/fa";

const certificates = [
  {
    title: "JP Morgan Software Engineering Virtual Experience",
    issuer: "Forage",
    year: "2026",
    link: "#",
  },
  {
    title: "MATLAB Onramp",
    issuer: "MathWorks",
    year: "2025",
    link: "#",
  },
 
];

const Certificates = () => {
  return (
    <section
      id="certificates"
      className="bg-slate-900 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-5xl font-bold text-center mb-16"
        >
          Certifications
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {certificates.map((certificate) => (
            <motion.div
              key={certificate.title}
              whileHover={{ scale: 1.05 }}
              className="bg-slate-800 rounded-2xl border border-slate-700 p-8 shadow-xl"
            >
              <FaCertificate className="text-yellow-400 text-5xl mb-6" />

              <h3 className="text-2xl font-bold mb-4">
                {certificate.title}
              </h3>

              <p className="text-gray-300">
                {certificate.issuer}
              </p>

              <p className="text-gray-500 mt-2">
                {certificate.year}
              </p>

              <button className="mt-6 bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg">
                View Certificate
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;