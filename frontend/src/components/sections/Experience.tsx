import { motion } from "framer-motion";

const experiences = [
  {
    title: "Web Development Intern",
    company: "Sanity Technologies Pvt. Ltd.",
    period: "2025",
    description:
      "Developed responsive web applications using HTML, CSS, JavaScript, Bootstrap, and React. Worked with REST APIs and contributed to building modern web applications during the internship.",
  },
  {
    title: "AI Projects",
    company: "Personal Projects",
    period: "2026 - Present",
    description:
      "Built AI-powered applications including an AI Personal Finance Assistant, Face Recognition Attendance System, and Jarvis AI Assistant using Python, FastAPI, React, TypeScript, OpenCV, and Large Language Models.",
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-5xl font-bold text-center mb-16"
        >
          Experience
        </motion.h2>

        <div className="space-y-8">
          {experiences.map((exp) => (
            <motion.div
              key={exp.title}
              whileHover={{ scale: 1.02 }}
              className="bg-slate-800 border border-slate-700 rounded-2xl p-8 shadow-xl"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-center">
                <div>
                  <h3 className="text-2xl font-bold text-blue-400">
                    {exp.title}
                  </h3>

                  <p className="text-gray-300 mt-1">
                    {exp.company}
                  </p>
                </div>

                <span className="text-gray-400 mt-3 md:mt-0">
                  {exp.period}
                </span>
              </div>

              <p className="text-gray-300 mt-6 leading-7">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;