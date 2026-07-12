import { motion } from "framer-motion";
import {
  FaPython,
  FaReact,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiFastapi,
  SiTypescript,
  SiMongodb,
  SiOpencv,
} from "react-icons/si";

const skills = [
  {
    name: "Python",
    icon: <FaPython className="text-yellow-400 text-5xl" />,
    level: "Advanced",
  },
  {
    name: "React",
    icon: <FaReact className="text-cyan-400 text-5xl" />,
    level: "Intermediate",
  },
  {
    name: "TypeScript",
    icon: <SiTypescript className="text-blue-500 text-5xl" />,
    level: "Intermediate",
  },
  {
    name: "FastAPI",
    icon: <SiFastapi className="text-green-400 text-5xl" />,
    level: "Advanced",
  },
  {
    name: "OpenCV",
    icon: <SiOpencv className="text-red-400 text-5xl" />,
    level: "Intermediate",
  },
  {
    name: "MongoDB",
    icon: <SiMongodb className="text-green-500 text-5xl" />,
    level: "Intermediate",
  },
  {
    name: "Git",
    icon: <FaGitAlt className="text-orange-500 text-5xl" />,
    level: "Intermediate",
  },
  {
    name: "GitHub",
    icon: <FaGithub className="text-white text-5xl" />,
    level: "Intermediate",
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center mb-16"
        >
          Skills
        </motion.h2>

        <div className="grid md:grid-cols-4 gap-8">
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              whileHover={{ scale: 1.08 }}
              className="bg-slate-800 rounded-2xl p-8 border border-slate-700 shadow-xl flex flex-col items-center"
            >
              {skill.icon}

              <h3 className="text-2xl font-semibold mt-5">
                {skill.name}
              </h3>

              <p className="text-blue-400 mt-2">
                {skill.level}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;