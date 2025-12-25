import { motion } from "framer-motion";
import { Section } from "../Section";
import { Quote } from "lucide-react";

const testimonials = [
    {
        name: "John Doe",
        role: "Boxing Client",
        quote: "Mubarak's coaching style is intense but incredibly rewarding. I've never felt stronger.",
        image: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
        name: "Sarah Smith",
        role: "Personal Training",
        quote: "The discipline I learned at Black Lion Gym changed my life. Highly recommended!",
        image: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
        name: "Michael Chen",
        role: "Athlete",
        quote: "Top tier facilities and even better guidance. Mubarak knows his stuff.",
        image: "https://randomuser.me/api/portraits/men/85.jpg"
    }
];

export function Testimonials() {
    return (
        <Section id="testimonials" className="bg-gradient-to-b from-[var(--color-bg-dark)] to-[var(--color-bg-card)]">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                    Client <span className="text-[var(--color-neon-gold)]">Stories</span>
                </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {testimonials.map((t, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -10 }}
                        className="p-8 rounded-2xl bg-black/40 border border-white/5 relative"
                    >
                        <Quote className="text-[var(--color-neon-gold)]/20 absolute top-6 right-6" size={48} />
                        <p className="text-gray-300 mb-6 italic relative z-10">"{t.quote}"</p>
                        <div className="flex items-center gap-4">
                            <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full border border-[var(--color-neon-gold)]" />
                            <div>
                                <h4 className="text-white font-bold">{t.name}</h4>
                                <span className="text-xs text-[var(--color-neon-blue)]">{t.role}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
