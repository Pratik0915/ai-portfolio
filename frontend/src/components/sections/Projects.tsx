import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "AI Personal Finance Assistant",
    emoji: "🤖",
    description:
      "An AI-powered personal finance assistant built with React, FastAPI, TypeScript, and Groq. It provides grounded financial insights with AI fallback responses.",
    tech: ["React", "TypeScript", "FastAPI", "Groq", "Python"],
    github: "#",
    demo: "#",
  },
  {
    title: "Face Recognition Attendance System",
    emoji: "👤",
    description:
      "Attendance system using Python, OpenCV, and face recognition to automatically identify users and store attendance records.",
    tech: ["Python", "OpenCV", "Face Recognition"],
    github: "#",
    demo: "#",
  },
  {
    title: "Jarvis AI Assistant",
    emoji: "🎙️",
    description:
      "Desktop AI assistant capable of voice interaction, automation, web search, and AI conversations.",
    tech: ["Python", "Speech Recognition", "OpenAI"],
    github: "#",
    demo: "#",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="bg-slate-900 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center mb-16"
        >
          Featured Projects
        </motion.h2>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <motion.div
              key={project.title}
              whileHover={{ scale: 1.03 }}
              className="bg-slate-800 rounded-2xl p-8 border border-slate-700 shadow-xl"
            >
              <h3 className="text-2xl font-bold mb-4">
                {project.emoji} {project.title}
              </h3>

              <p className="text-gray-300 mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="bg-blue-600 px-3 py-1 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-6 text-xl">
                <a href={project.github}>
                  <FaGithub className="hover:text-blue-400" />
                </a>

                <a href={project.demo}>
                  <FaExternalLinkAlt className="hover:text-blue-400" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;