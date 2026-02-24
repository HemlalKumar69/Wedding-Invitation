import { motion } from "framer-motion";

const Cover = ({ onOpen }) => {
  return (
    <motion.div
      className="relative h-screen flex items-center justify-center text-center overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#5c0000] via-[#7b0000] to-[#5c0000]" />

      {/* Golden Vertical Line */}
      <div className="absolute h-full w-2 bg-gradient-to-b from-yellow-300 to-yellow-600 opacity-80" />

      {/* Glass Card */}
      <div className="relative z-10 border border-gold px-8 py-12 md:px-16 md:py-16 bg-white/5 backdrop-blur-md rounded-lg shadow-2xl">
        
        <p className="font-script text-gold text-3xl md:text-4xl mb-4">
          You Are Invited
        </p>

        <h1 className="font-serif text-white text-4xl md:text-6xl font-bold mb-8">
          Suman <span className="text-gold">&</span> priya
        </h1>

        <button
          onClick={onOpen}
          className="bg-gold text-royal px-6 py-3 md:px-8 md:py-4 font-semibold tracking-wider hover:scale-105 transition duration-300 shadow-lg"
        >
          OPEN INVITATION
        </button>

        <p className="text-xs text-gray-300 mt-6">
          Tap to begin celebration
        </p>
      </div>
    </motion.div>
  );
};

export default Cover;




