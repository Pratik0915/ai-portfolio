import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";
import Button from "../common/Button";

const Hero = () => {
  return (
   <section
  id="home"
  className="relative min-h-screen overflow-hidden bg-slate-950 text-white flex items-center pt-24"
>
      {/* Background Glow */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/20 blur-3xl rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-blue-400 text-lg mb-3">
            👋 Hello, I'm
          </p>

          <h1 className="text-6xl font-bold mb-5">
            Pratik Raj Harsh
          </h1>

          <TypeAnimation
            sequence={[
              "AI Engineer",
              1500,
              "Python Developer",
              1500,
              "FastAPI Developer",
              1500,
              "React Developer",
              1500,
            ]}
            wrapper="span"
            speed={40}
            repeat={Infinity}
            className="text-3xl font-semibold text-blue-500"
          />

          <p className="text-gray-400 mt-8 text-lg leading-8 max-w-xl">
            Building intelligent AI-powered applications using Python,
            FastAPI, React, TypeScript, OpenCV, Machine Learning,
            and Large Language Models.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-5 mt-10">
            <Button>🚀 View Projects</Button>

            <Button variant="secondary">
              🤖 Ask My AI
            </Button>
          </div>

          {/* Social Icons */}
          <div className="flex gap-6 text-3xl mt-10">
            <a
              href="https://github.com/Pratik0915"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub className="hover:text-blue-500 transition duration-300" />
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin className="hover:text-blue-500 transition duration-300" />
            </a>

            <a href="mailto:your@email.com">
              <FaEnvelope className="hover:text-blue-500 transition duration-300" />
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-12 mt-12">
            <div>
              <h2 className="text-3xl font-bold text-blue-500">5+</h2>
              <p className="text-gray-400">Projects</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-blue-500">10+</h2>
              <p className="text-gray-400">Certificates</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-blue-500">AI</h2>
              <p className="text-gray-400">Focused</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-blue-500 blur-3xl opacity-30"></div>

            <div className="relative w-80 h-80 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-7xl font-bold border-4 border-blue-500 shadow-2xl">
              PK
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;