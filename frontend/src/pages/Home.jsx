import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-white">
      <nav className="flex items-center justify-between px-8 py-4 bg-slate-800 shadow-lg">
        <div className="flex items-center gap-8">
          <img
            src="/assets/Memory_reboot_logo_white.png"
            alt="Memory Reboot"
            className="h-10 cursor-pointer"
            onClick={() => navigate("/")}
          />
          <button
            onClick={() => navigate("/games")}
            className="hover:text-teal-400 transition"
          >
            Games
          </button>
          <button
            onClick={() => navigate("/contact")}
            className="hover:text-teal-400 transition"
          >
            Contact
          </button>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => navigate("/register")}
            className="px-4 py-2 bg-teal-600 rounded-lg hover:bg-teal-700 transition duration-300"
          >
            Register
          </button>
          <button
            onClick={() => navigate("/login")}
            className="px-4 py-2 bg-indigo-600 rounded-lg hover:bg-indigo-700 transition duration-300"
          >
            Login
          </button>
        </div>
      </nav>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center justify-center flex-1 text-center gap-6 px-4"
      >
        <motion.img
          src="/assets/Memory_reboot_logo_white.png"
          alt="Memory Reboot"
          className="h-40"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
        />

        <motion.h1
          className="text-4xl md:text-5xl font-bold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Welcome to <span className="text-teal-400">Memory Reboot</span>
        </motion.h1>

        <motion.p
          className="text-lg text-gray-300 max-w-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          Boost your brain power with fun and interactive memory games.
          Challenge yourself daily and track your progress.
        </motion.p>

        <div className="flex gap-6 mt-4">
          <motion.button
            onClick={() => navigate("/games")}
            className="px-6 py-3 bg-teal-600 rounded-lg shadow hover:bg-teal-700 transition duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Play Games
          </motion.button>

          <motion.button
            onClick={() => navigate("/register")}
            className="px-6 py-3 bg-indigo-600 rounded-lg shadow hover:bg-indigo-700 transition duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
