import { motion } from "framer-motion";

const BlessingsVenue = () => {
    return (
        <section className="bg-cream py-20 px-6">

            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">

                {/* Blessings Card */}
                <motion.div
                    className="relative border-2 border-gold p-10 bg-[#f8f1d4] shadow-xl"
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                >
                    {/* Crown */}
                    <div className="absolute -top-6 left-6 text-3xl text-gold">
                        👑
                    </div>

                    <h2 className="text-3xl md:text-4xl font-serif text-center text-royal mb-6">
                        Blessings From
                    </h2>

                    <div className="text-center space-y-6">

                        <div>
                            <p className="text-sm tracking-widest text-gold">
                                GROOM'S PARENTS
                            </p>
                            <p className="text-xl font-serif mt-2 text-gray-800">
                                Mr. Ganesh Mahto & Mrs. Sawatri Devi
                            </p>
                        </div>

                        <div>
                            <p className="text-sm tracking-widest text-gold">
                                BRIDE'S PARENTS
                            </p>
                            <p className="text-xl font-serif mt-2 text-gray-800">
                                Mr. Nageshwar Mandal & Mrs. Malti Devi
                            </p>
                        </div>

                        <p className="font-script text-2xl text-gold mt-8">
                            With Grandparents
                        </p>

                    </div>
                </motion.div>


                {/* Venue Card */}
                <motion.div
                    className="bg-white shadow-xl p-8 rounded-md"
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl font-serif text-center text-royal mb-6">
                        The Royal Venue
                    </h2>

                    {/* Map Image */}
                    <img
                        src="/map.jpeg"
                        alt="Venue Map"
                        className="w-full h-56 object-cover rounded-md shadow-md"
                    />

                    <p className="text-center mt-6 text-lg font-serif text-gray-700">
                        Masipirhi Barkatha Hazaribagh
                    </p>

                    <div className="flex justify-center mt-6">
                        <a
                            href="https://maps.google.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-royal text-white px-6 py-3 rounded-full shadow-md hover:scale-105 transition duration-300"
                        >
                            📍 Get Directions
                        </a>
                    </div>
                </motion.div>

            </div>

        </section>
    );
};

export default BlessingsVenue;