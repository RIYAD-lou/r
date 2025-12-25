import { motion } from "framer-motion";
import { Section } from "../Section";
import { Dumbbell, Users, Zap, ShoppingBag } from "lucide-react";

const services = [
    {
        icon: <Users size={32} />,
        title: "Personal Training",
        description: "One-on-one coaching tailored to your body type and goals. Custom workout plans and nutrition advice.",
        color: "var(--color-neon-gold)"
    },
    {
        icon: <Dumbbell size={32} />,
        title: "Boxing Coaching",
        description: "Learn the sweet science. Improve your reflexes, stamina, and self-defense skills with professional boxing drills.",
        color: "var(--color-neon-blue)"
    },
    {
        icon: <ShoppingBag size={32} />,
        title: "Supplements",
        description: "High-quality protein shakes, creatine, and pre-workouts to fuel your gains. Available directly at the gym.",
        color: "#FF5555"
    }
];

export function Services() {
    return (
        <Section id="services">
            <div className="text-center mb-16">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold text-white mb-4"
                >
                    My <span className="text-[var(--color-neon-gold)]">Services</span>
                </motion.h2>
                <p className="text-gray-400 max-w-xl mx-auto">
                    Comprehensive fitness solutions designed to elevate your performance.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {services.map((service, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        whileHover={{ y: -10, scale: 1.02 }}
                        className="group relative p-8 bg-[var(--color-bg-card)] rounded-2xl border border-white/5 hover:border-[var(--color-neon-gold)]/30 transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(0,0,0,0.4)]"
                    >
                        <div
                            className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 bg-white/5 group-hover:bg-white/10 transition-colors"
                            style={{ color: service.color }}
                        >
                            {service.icon}
                        </div>

                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[var(--color-neon-gold)] transition-colors">
                            {service.title}
                        </h3>
                        <p className="text-gray-400 leading-relaxed text-sm">
                            {service.description}
                        </p>

                        {/* Hover Glow Effect */}
                        <div
                            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-10 pointer-events-none transition-opacity duration-500"
                            style={{ background: `radial-gradient(circle at center, ${service.color}, transparent 70%)` }}
                        />
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
