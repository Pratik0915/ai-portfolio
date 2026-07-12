import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="bg-slate-900 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center mb-16"
        >
          About Me
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-slate-800/70 backdrop-blur-md border border-slate-700 rounded-3xl p-10 shadow-xl"
        >
          <p className="text-lg text-gray-300 leading-8">
            I'm{" "}
            <span className="text-blue-400 font-semibold">
              Pratik Raj Harsh
            </span>
            , a Final Year B.Tech student in Electronics & Telecommunication
            Engineering with a strong passion for Artificial Intelligence,
            Machine Learning, and Software Development.
          </p>

          <p className="text-lg text-gray-300 leading-8 mt-6">
            I enjoy building intelligent applications that combine AI with
            modern web technologies. My work focuses on Python, FastAPI,
            React, TypeScript, Computer Vision, Large Language Models (LLMs),
            and AI Automation.
          </p>

          <p className="text-lg text-gray-300 leading-8 mt-6">
            I have developed projects such as an AI Personal Finance Assistant,
            a Face Recognition Attendance System, and a Jarvis AI Voice
            Assistant, giving me practical experience in building end-to-end AI
            applications.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-14">

            {/* Education */}
            <div className="bg-slate-900 rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-blue-400 mb-4">
                🎓 Education
              </h3>

              <p className="text-gray-300 leading-7">
                B.Tech
                <br />
                Electronics & Telecommunication Engineering
                <br />
                Savitribai Phule Pune University (SPPU)
                <br />
                Expected Graduation: 2027
              </p>
            </div>

            {/* Interests */}
            <div className="bg-slate-900 rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-blue-400 mb-4">
                💻 Technical Interests
              </h3>

              <ul className="space-y-2 text-gray-300">
                <li>• Artificial Intelligence</li>
                <li>• Machine Learning</li>
                <li>• Large Language Models</li>
                <li>• Computer Vision</li>
                <li>• FastAPI</li>
                <li>• React & TypeScript</li>
              </ul>
            </div>

            {/* Goal */}
            <div className="bg-slate-900 rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-blue-400 mb-4">
                🎯 Career Goal
              </h3>

              <p className="text-gray-300 leading-7">
                To become an AI Engineer building intelligent,
                scalable applications powered by LLMs, Computer Vision,
                FastAPI, and modern AI technologies that solve real-world
                problems.
              </p>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;