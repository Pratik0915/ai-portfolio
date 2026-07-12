import { FaGithub, FaLinkedin } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-800 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        
        <h1 className="text-2xl font-bold text-white">
          Pratik<span className="text-blue-500">.AI</span>
        </h1>

        <ul className="hidden md:flex gap-8 text-gray-300">
          <li><a href="#home" className="hover:text-blue-500">Home</a></li>
          <li><a href="#about" className="hover:text-blue-500">About</a></li>
          <li><a href="#skills" className="hover:text-blue-500">Skills</a></li>
          <li><a href="#projects" className="hover:text-blue-500">Projects</a></li>
          <li><a href="#contact" className="hover:text-blue-500">Contact</a></li>
        </ul>

        <div className="flex gap-4 text-2xl text-white">
          <a href="https://github.com/Pratik0915" target="_blank" rel="noreferrer">
            <FaGithub className="hover:text-blue-500 transition" />
          </a>

          <a href="https://linkedin.com" target="_blank" rel="noreferrer">
            <FaLinkedin className="hover:text-blue-500 transition" />
          </a>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;