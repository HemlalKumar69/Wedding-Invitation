import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden bg-gradient-to-r from-[#5c0000] via-[#7b0000] to-[#5c0000] px-6">

      {/* Soft Dark Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-3xl"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* Om Symbol */}
        <div className="text-4xl md:text-5xl text-green-400 mb-4">
          ॐ
        </div>

        <p className="tracking-widest text-sm md:text-base text-gray-200 mb-4">
          TOGETHER WITH OUR FAMILIES
        </p>

        <h1 className="font-script text-gold text-4xl md:text-7xl mb-4">
        Suman <span className="text-yellow-300">&</span> Priya
        </h1>

        <p className="text-gray-200 mb-6">
          Invite you to join us in the celebration of our love
        </p>

        <div className="border-t border-gold w-24 mx-auto mb-4" />

        <p className="font-semibold tracking-widest text-white">
          MARCH 13, 2026
        </p>

        <div className="border-t border-gold w-24 mx-auto my-4" />

        <p className="text-gray-200">
          Masipirhi Barkatha Hazaribagh
        </p>
      </motion.div>
    </section>
  );
};

export default Hero;