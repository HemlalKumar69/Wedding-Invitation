import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const fullText = `Love is not just about finding the right person,
but creating the right relationship. It's not about
how much love you have in the beginning,
but how much love you build till the end.`;

const Story = () => {
  const [displayedText, setDisplayedText] = useState("");
  const [startTyping, setStartTyping] = useState(false);

  useEffect(() => {
    if (!startTyping) return;

    let index = 0;
    const interval = setInterval(() => {
      setDisplayedText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) {
        clearInterval(interval);
      }
    }, 25); // speed control (lower = faster)

    return () => clearInterval(interval);
  }, [startTyping]);

  return (
    <section className="bg-cream min-h-screen flex flex-col items-center justify-center text-center px-6 py-16">

      <motion.div
        className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-20"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        {/* Groom */}
        <div className="flex flex-col items-center">
          <img
            src="/suman2.jpeg"
            alt="Aarav"
            className="w-40 h-40 md:w-52 md:h-52 rounded-full object-cover shadow-xl"
          />
          <h2 className="font-script text-2xl mt-4 text-royal">
          Suman
          </h2>
          <p className="text-sm text-gray-600 mt-2 max-w-xs">
            "The moment I saw her, I knew she was my forever."
          </p>
        </div>

        {/* Heart */}
        <div className="text-gold text-3xl md:text-4xl">
          ❤
        </div>

        {/* Bride */}
        <div className="flex flex-col items-center">
          <img
            src="/priya2.jpeg"
            alt="Divya"
            className="w-40 h-40 md:w-52 md:h-52 rounded-full object-cover shadow-xl"
          />
          <h2 className="font-script text-2xl mt-4 text-royal">
            Priya
          </h2>
          <p className="text-sm text-gray-600 mt-2 max-w-xs">
            "In him, I found my home and my heart."
          </p>
        </div>
      </motion.div>

      {/* Typing Quote */}
      <motion.p
        className="mt-16 text-gray-900 max-w-xl whitespace-pre-line font-semibold"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        onViewportEnter={() => setStartTyping(true)}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        {displayedText}
        <span className="animate-pulse">|</span>
      </motion.p>

    </section>
  );
};

export default Story;