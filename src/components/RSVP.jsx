// import { motion } from "framer-motion";
// import { useState } from "react";

// const RSVP = () => {
//     const [guests, setGuests] = useState(1);
//     const [attending, setAttending] = useState("yes");

//     return (
//         <section className="bg-royal min-h-screen flex items-center justify-center px-6 py-20">

//             <motion.div
//                 className="w-full max-w-xl border border-gold rounded-xl p-10 bg-[#6d0f0f]/90 backdrop-blur-md text-white shadow-2xl"
//                 initial={{ opacity: 0, y: 40 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 1 }}
//                 viewport={{ once: true }}
//             >
//                 {/* Icon */}
//                 <div className="text-center text-gold text-5xl mb-4">
//                     ✉
//                 </div>

//                 <h2 className="text-4xl font-serif text-center mb-4">
//                     RSVP
//                 </h2>

//                 <p className="text-center text-gray-300 mb-10">
//                     Please confirm your presence by November 1st
//                 </p>

//                 {/* Full Name */}
//                 <div className="mb-6">
//                     <label className="block text-gold mb-2 tracking-widest text-sm">
//                         FULL NAME
//                     </label>
//                     <input
//                         type="text"
//                         placeholder="Enter your name"
//                         className="w-full bg-[#5a0e0e] border-b border-gold p-3 outline-none text-white"
//                     />
//                 </div>

//                 {/* Guests */}
//                 <div className="mb-6">
//                     <label className="block text-gold mb-2 tracking-widest text-sm">
//                         NUMBER OF GUESTS
//                     </label>
//                     <select
//                         value={guests}
//                         onChange={(e) => setGuests(e.target.value)}
//                         className="w-full bg-[#5a0e0e] border-b border-gold p-3 outline-none text-white"
//                     >
//                         {[1, 2, 3, 4, 5].map(num => (
//                             <option key={num} value={num}>{num}</option>
//                         ))}
//                     </select>
//                 </div>

//                 {/* Attending */}
//                 <div className="mb-10">
//                     <label className="block text-gold mb-4 tracking-widest text-sm">
//                         ATTENDING?
//                     </label>

//                     <div className="flex gap-8">

//                         <label className="flex items-center gap-2 cursor-pointer">
//                             <input
//                                 type="radio"
//                                 name="attending"
//                                 value="yes"
//                                 checked={attending === "yes"}
//                                 onChange={() => setAttending("yes")}
//                             />
//                             Joyfully Accepts
//                         </label>

//                         <label className="flex items-center gap-2 cursor-pointer">
//                             <input
//                                 type="radio"
//                                 name="attending"
//                                 value="no"
//                                 checked={attending === "no"}
//                                 onChange={() => setAttending("no")}
//                             />
//                             Regretfully Declines
//                         </label>

//                     </div>
//                 </div>

//                 {/* Button */}
//                 <button className="w-full bg-gold text-black py-4 font-semibold tracking-wide hover:scale-105 transition duration-300">
//                     SEND CONFIRMATION
//                 </button>

//             </motion.div>
//         </section>
//     );
// };

// export default RSVP;










import { motion } from "framer-motion";
import { useState } from "react";

const RSVP = () => {
    const [name, setName] = useState("");
    const [guests, setGuests] = useState(1);
    const [attending, setAttending] = useState("yes");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!name.trim()) {
            alert("Please enter your name");
            return;
        }

        const phoneNumber = "917254906434"

        const responseText =
            attending === "yes"
                ? "Joyfully Accepts"
                : "Regretfully Declines";

        const message = `
💍 Wedding RSVP Confirmation 💍

Name: ${name}
Guests: ${guests}
Response: ${responseText}
        `;

        const encodedMessage = encodeURIComponent(message);

        // Show Thank You screen
        setSubmitted(true);

        // Send WhatsApp
        window.open(
            `https://wa.me/${phoneNumber}?text=${encodedMessage}`,
            "_blank"
        );
    };

    return (
        <section className="bg-royal min-h-screen flex items-center justify-center px-6 py-20">

            <motion.div
                className="w-full max-w-xl border border-gold rounded-xl p-10 bg-[#6d0f0f]/90 backdrop-blur-md text-white shadow-2xl"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
            >

                {!submitted ? (
                    <>
                        <div className="text-center text-gold text-5xl mb-4">
                            ✉
                        </div>

                        <h2 className="text-4xl font-serif text-center mb-4">
                            RSVP
                        </h2>

                        <p className="text-center text-gray-300 mb-10">
                            Please confirm your presence by March 5th
                        </p>

                        <form onSubmit={handleSubmit}>

                            <div className="mb-6">
                                <label className="block text-gold mb-2 text-sm">
                                    FULL NAME
                                </label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Enter your name"
                                    className="w-full bg-[#5a0e0e] border-b border-gold p-3 outline-none text-white"
                                />
                            </div>

                            <div className="mb-6">
                                <label className="block text-gold mb-2 text-sm">
                                    NUMBER OF GUESTS
                                </label>
                                <select
                                    value={guests}
                                    onChange={(e) => setGuests(e.target.value)}
                                    className="w-full bg-[#5a0e0e] border-b border-gold p-3 outline-none text-white"
                                >
                                    {[1,2,3,4,5].map(num => (
                                        <option key={num} value={num}>{num}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="mb-10">
                                <label className="block text-gold mb-4 text-sm">
                                    ATTENDING?
                                </label>

                                <div className="flex gap-8">
                                    <label className="flex items-center gap-2">
                                        <input
                                            type="radio"
                                            checked={attending === "yes"}
                                            onChange={() => setAttending("yes")}
                                        />
                                        Joyfully Accepts
                                    </label>

                                    <label className="flex items-center gap-2">
                                        <input
                                            type="radio"
                                            checked={attending === "no"}
                                            onChange={() => setAttending("no")}
                                        />
                                        Regretfully Declines
                                    </label>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-gold text-black py-4 font-semibold hover:scale-105 transition"
                            >
                                SEND CONFIRMATION
                            </button>

                        </form>
                    </>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        className="text-center"
                    >
                        <div className="text-green-400 text-6xl mb-6">✔</div>
                        <h2 className="text-4xl font-serif text-gold mb-4">
                            Thank You!
                        </h2>
                        <p className="text-gray-300">
                            Your response has been recorded.
                        </p>
                    </motion.div>
                )}

            </motion.div>
        </section>
    );
};

export default RSVP;