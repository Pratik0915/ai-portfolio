import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-5xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center mb-16"
        >
          Contact Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Left */}

          {/* Left */}

<div>
  <h3 className="text-3xl font-bold mb-6">
    Let's Build Something Amazing 🚀
  </h3>

  <p className="text-gray-400 leading-8">
    I'm always interested in AI engineering opportunities,
    internships, collaborations, and exciting projects.
    Feel free to connect with me.
  </p>

  <div className="space-y-6 mt-10">

    <div className="flex items-center gap-4">
      <FaEnvelope className="text-blue-500 text-2xl" />
      <a
        href="mailto:pratikraj748@gmail.com"
        className="hover:text-blue-400 transition"
      >
        pratikraj748@gmail.com
      </a>
    </div>

    <div className="flex items-center gap-4">
      <FaGithub className="text-2xl" />
      <a
  href="https://github.com/Pratik0915"
  target="_blank"
  rel="noopener noreferrer"
  className="hover:text-blue-400 transition"
>
  Pratik0915
</a>
    </div>

    <div className="flex items-center gap-4">
      <FaLinkedin className="text-blue-500 text-2xl" />
     <a
  href="https://www.linkedin.com/in/pratikrajharsh"
  target="_blank"
  rel="noopener noreferrer"
  className="hover:text-blue-400 transition"
>
  Pratik Raj Harsh
</a>
    </div>

  </div>
</div>

          {/* Right */}

          <form className="space-y-6">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-slate-800 rounded-xl p-4 outline-none border border-slate-700"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-slate-800 rounded-xl p-4 outline-none border border-slate-700"
            />

            <textarea
              rows={6}
              placeholder="Your Message"
              className="w-full bg-slate-800 rounded-xl p-4 outline-none border border-slate-700"
            ></textarea>

            <button
              className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-xl font-semibold"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
};

export default Contact;