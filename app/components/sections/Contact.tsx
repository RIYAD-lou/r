import { motion } from "framer-motion";
import { Section } from "../Section";
import { MapPin, Phone, Mail, Send } from "lucide-react";

export function Contact() {
    return (
        <Section id="contact" className="relative">
            {/* Background Glow */}
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[var(--color-neon-blue)]/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="grid md:grid-cols-2 gap-16">
                {/* Contact Info */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl font-bold text-white mb-6">
                        Get In <span className="text-[var(--color-neon-gold)]">Touch</span>
                    </h2>
                    <p className="text-gray-400 mb-8 text-lg">
                        Ready to transform? Visit us at Black Lion Gym or send a message to book your first session.
                    </p>

                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-white/5 rounded-lg text-[var(--color-neon-gold)]">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-lg">Visit Us</h3>
                                <p className="text-gray-400">Konel JB Building, 3rd Floor<br />Addis Ababa, Ethiopia</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-white/5 rounded-lg text-[var(--color-neon-gold)]">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-lg">Call Us</h3>
                                <p className="text-gray-400">0991289526</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-white/5 rounded-lg text-[var(--color-neon-gold)]">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-lg">Email Us</h3>
                                <p className="text-gray-400">contact@blacklion.gym</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Contact Form */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="bg-[var(--color-bg-card)] p-8 rounded-2xl border border-white/10"
                >
                    <form className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-400">Name</label>
                                <input type="text" className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-[var(--color-neon-gold)] focus:outline-none transition-colors" placeholder="Your Name" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-400">Email</label>
                                <input type="email" className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-[var(--color-neon-gold)] focus:outline-none transition-colors" placeholder="john@example.com" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400">Message</label>
                            <textarea rows={4} className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-[var(--color-neon-gold)] focus:outline-none transition-colors" placeholder="I want to book a session..." />
                        </div>

                        <button className="w-full py-4 bg-gradient-to-r from-[var(--color-neon-gold)] to-orange-500 text-black font-bold rounded-lg hover:scale-[1.02] transition-transform shadow-[0_0_20px_rgba(255,215,0,0.3)] flex items-center justify-center gap-2">
                            Send Message <Send size={18} />
                        </button>
                    </form>
                </motion.div>
            </div>
        </Section>
    );
}
