// import { motion } from "framer-motion";

// const events = [
//   {
//     title: "The Engagement",
//     date: "Dec 10, 2030 | 7:00 PM",
//     venue: "Hotel Taj Lake Palace",
//     tag: "RING CEREMONY",
//     quote: "The beginning of forever.",
//     icon: "💍",
//   },
//   {
//     title: "Mehendi Ceremony",
//     date: "Dec 11, 2030 | 11:00 AM",
//     venue: "Poolside, The Oberoi Udaivilas",
//     tag: "HENNA & FOLK SONGS",
//     quote: "Color of love on hands.",
//     icon: "✨",
//   },
//   {
//     title: "Sangeet Night",
//     date: "Dec 11, 2030 | 8:00 PM",
//     venue: "Grand Ballroom, Udaivilas",
//     tag: "DANCE & MUSIC",
//     quote: "Dance the night away!",
//     icon: "🎵",
//   },
//   {
//     title: "The Wedding",
//     date: "Dec 12, 2030 | 5:00 PM",
//     venue: "Jagmandir Island Palace",
//     tag: "PHERAS & RECEPTION",
//     quote: "The Royal Union.",
//     icon: "🕊",
//   },
// ];

// const Events = () => {
//   return (
//     <section className="relative bg-royal text-white py-20 px-6 overflow-hidden">

//       {/* Floating Petals (light effect) */}
//       <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(circle_at_20%_30%,#fff_2px,transparent_2px),radial-gradient(circle_at_70%_60%,#fff_2px,transparent_2px)] bg-[length:200px_200px]" />

//       <div className="max-w-4xl mx-auto relative">

//         {/* Heading */}
//         <motion.div
//           className="text-center mb-16"
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           transition={{ duration: 1 }}
//           viewport={{ once: true }}
//         >
//           <h2 className="text-4xl md:text-5xl font-serif text-gold">
//             Wedding Events
//           </h2>
//           <p className="text-gray-300 mt-4">
//             A celebration of love and tradition
//           </p>
//         </motion.div>

//         {/* Timeline */}
//         <div className="relative border-l-2 border-gold pl-8 space-y-16">

//           {events.map((event, index) => (
//             <motion.div
//               key={index}
//               className="relative"
//               initial={{ opacity: 0, x: -40 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.8 }}
//               viewport={{ once: true }}
//             >
//               {/* Circle Marker */}
//               <div className="absolute -left-[18px] top-2 w-6 h-6 bg-gold rounded-full border-4 border-royal shadow-lg" />

//               {/* Event Content */}
//               <h3 className="text-3xl md:text-4xl text-gold font-serif mb-2">
//                 {event.title}
//               </h3>

//               <p className="text-lg font-semibold">
//                 {event.date}
//               </p>

//               <p className="text-gray-300 mb-2">
//                 {event.venue}
//               </p>

//               <p className="tracking-widest text-sm text-gold mb-6">
//                 {event.tag}
//               </p>

//               {/* Highlight Card */}
//               <div className="border border-gold rounded-xl p-6 bg-white/5 backdrop-blur-md">
//                 <div className="text-3xl mb-3 text-gold">
//                   {event.icon}
//                 </div>
//                 <p className="italic text-gray-200">
//                   "{event.quote}"
//                 </p>
//               </div>

//             </motion.div>
//           ))}

//         </div>

//       </div>
//     </section>
//   );
// };

// export default Events;












import { motion } from "framer-motion";

const events = [
  {
    title: "Ladki Kadhahu Ceremony",
    date: "March 11, 2026 | Wednesday",
    venue: "Bride's Residence",
    tag: "TRADITIONAL RITUAL",
    quote: "A beautiful beginning with family blessings.",
    icon: "🌸",
  },
  {
    title: "Barati Welcome",
    date: "March 11, 2026 | Wednesday",
    venue: "Groom's Side Gathering",
    tag: "BARAAT CEREMONY",
    quote: "A grand celebration as the baraat arrives.",
    icon: "🥁",
  },
  {
    title: "Mehendi & Haldi Ceremony",
    date: "March 12, 2026 | Thursday",
    venue: "Family Courtyard",
    tag: "MEHENDI & HALDI",
    quote: "Colors of love and blessings of turmeric.",
    icon: "🌼",
  },
  {
    title: "Wedding Ceremony",
    date: "March 13, 2026 | Friday",
    venue: "Wedding Venue",
    tag: "HOLY MATRIMONY",
    quote: "Two hearts unite in a sacred bond.",
    icon: "🕊",
  },
];

const Events = () => {
  return (
    <section className="relative bg-royal text-white py-20 px-6 overflow-hidden">

      {/* Floating Petals (light effect) */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(circle_at_20%_30%,#fff_2px,transparent_2px),radial-gradient(circle_at_70%_60%,#fff_2px,transparent_2px)] bg-[length:200px_200px]" />

      <div className="max-w-4xl mx-auto relative">

        {/* Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-serif text-gold">
            Wedding Events
          </h2>
          <p className="text-gray-300 mt-4">
            A celebration of love and tradition
          </p>
        </motion.div>

        {/* Timeline */}
      <div className="relative border-l-2 border-gold pl-8 space-y-16">

          {events.map((event, index) => (
            <motion.div
              key={index}
              className="relative"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {/* Circle Marker */}
              <div className="absolute -left-[18px] top-2 w-6 h-6 bg-gold rounded-full border-4 border-royal shadow-lg" />

              {/* Event Content */}
              <h3 className="text-3xl md:text-4xl text-gold font-serif mb-2  ml-4">
                {event.title}
              </h3>

              <p className="text-lg font-semibold">
                {event.date}
              </p>

              <p className="text-gray-300 mb-2">
                {event.venue}
              </p>

              <p className="tracking-widest text-sm text-gold mb-6">
                {event.tag}
              </p>

              {/* Highlight Card */}
              <div className="border border-gold rounded-xl p-6 bg-white/5 backdrop-blur-md">
                <div className="text-3xl mb-3 text-gold">
                  {event.icon}
                </div>
                <p className="italic text-gray-200">
                  "{event.quote}"
                </p>
              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Events;