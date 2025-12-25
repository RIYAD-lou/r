import { motion } from "framer-motion";
import { Section } from "../Section";
import { Award, Clock, Target } from "lucide-react";

export function About() {
    return (
        <Section id="about" className="bg-black/50">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                {/* Image/Visual Side */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                >
                    <div className="aspect-square rounded-2xl overflow-hidden border border-white/10 bg-gray-900 relative group">
                        {/* Placeholder Image */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-neon-gold)]/20 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-gray-500 text-lg">Mubarak Training Photo</span>
                        </div>
                    </div>
                    {/* Floating Badge */}
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -bottom-6 -right-6 bg-[var(--color-bg-card)] border border-[var(--color-neon-gold)] p-4 rounded-xl shadow-[0_0_20px_rgba(255,215,0,0.2)]"
                    >
                        <div className="flex items-center gap-3">
                            <Clock className="text-[var(--color-neon-gold)]" size={24} />
                            <div>
                                <p className="text-2xl font-bold text-white">7+</p>
                                <p className="text-xs text-gray-400 uppercase tracking-wider">Years Exp.</p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="space-y-6"
                >
                    <h2 className="text-4xl font-bold text-white">
                        More Than Just A <span className="text-[var(--color-neon-gold)]">Trainer</span>
                    </h2>
                    <p className="text-gray-400 text-lg leading-relaxed">
                        I am Mubarak Hasen, the founder of Black Lion Gym. My philosophy is simple: the body achieves what the mind believes. With over 7 years of experience in personal training and boxing coaching, I help clients break through their limits.
                    </p>
                    <p className="text-gray-400 text-lg leading-relaxed">
                        Whether you want to build muscle, lose weight, or master the art of boxing, I provide the discipline, technique, and motivation you need to succeed.
                    </p>

                    <div className="grid grid-cols-2 gap-4 pt-4">
                        <div className="flex items-center gap-3 p-4 bg-white/5 rounded-lg border border-white/5 hover:border-[var(--color-neon-gold)]/50 transition-colors">
                            <Target className="text-[var(--color-neon-blue)]" />
                            <span className="font-semibold">Goal Oriented</span>
                        </div>
                        <div className="flex items-center gap-3 p-4 bg-white/5 rounded-lg border border-white/5 hover:border-[var(--color-neon-gold)]/50 transition-colors">
                            <Award className="text-[var(--color-neon-gold)]" />
                            <span className="font-semibold">Certified Coach</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </Section>
    );
}
