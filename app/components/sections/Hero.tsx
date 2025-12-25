import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-[var(--color-bg-dark)]">
            {/* Background Ambience */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--color-neon-blue)]/5 rounded-full blur-[120px] mix-blend-screen animate-pulse" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[var(--color-neon-gold)]/5 rounded-full blur-[120px] mix-blend-screen animate-pulse" style={{ animationDelay: "2s" }} />
            </div>

            <div className="container mx-auto px-4 z-10 grid md:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <div className="space-y-6 text-center md:text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-[var(--color-neon-gold)] font-bold tracking-widest text-sm uppercase mb-2">
                            Black Lion Gym
                        </h2>
                        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-4">
                            MUBARAK <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">HASEN</span>
                        </h1>
                        <p className="text-xl text-gray-400 max-w-lg mx-auto md:mx-0">
                            Personal Trainer & Boxing Coach. <br />
                            Forging elite physics through discipline and science.
                        </p>
                    </motion.div>

                    {/* CTA Buttons - Floating Effect */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
                    >
                        <motion.a
                            href="#contact"
                            className="px-8 py-4 bg-[var(--color-neon-gold)] text-black font-bold rounded-full flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,215,0,0.3)] hover:shadow-[0_0_30px_rgba(255,215,0,0.5)] transition-all"
                            whileHover={{ scale: 1.05, y: -5 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Book a Session <ArrowRight size={20} />
                        </motion.a>
                        <motion.a
                            href="#contact"
                            className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold rounded-full flex items-center justify-center gap-2 hover:bg-white/10 hover:border-white/50 transition-all"
                            whileHover={{ scale: 1.05, y: -5 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Contact Me <Mail size={20} />
                        </motion.a>
                    </motion.div>
                </div>

                {/* Hero Image - Anti Gravity Float */}
                <motion.div
                    animate={{ y: [-15, 15, -15] }}
                    transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
                    className="relative hidden md:block"
                >
                    {/* Placeholder for MUBARAK Photo */}
                    <div className="relative z-10 w-full max-w-md mx-auto aspect-[3/4] bg-gradient-to-b from-gray-800 to-black rounded-2xl border border-white/10 flex items-center justify-center overflow-hidden shadow-2xl">
                        <span className="text-gray-600 font-bold text-2xl">MUBARAK HASEN</span>
                        {/* Glow Ring */}
                        <div className="absolute inset-0 rounded-2xl border border-[var(--color-neon-gold)]/30 shadow-[0_0_50px_rgba(255,215,0,0.1)]" />
                    </div>

                    {/* Decorative Elements */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute -top-10 -right-10 w-40 h-40 border border-[var(--color-neon-blue)]/20 rounded-full border-dashed"
                    />
                    <div className="absolute -bottom-5 -left-5 w-24 h-24 bg-[var(--color-neon-gold)]/10 rounded-full blur-xl" />
                </motion.div>
            </div>
        </section>
    );
}
