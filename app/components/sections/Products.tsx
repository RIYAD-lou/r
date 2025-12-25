import { motion } from "framer-motion";
import { Section } from "../Section";
import { ShoppingCart, Star } from "lucide-react";

// Placeholder data for supplements
const products = [
    {
        id: 1,
        name: "Whey Protein Isolate",
        price: "2500 ETB",
        rating: 5,
        image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&q=80&w=400",
        desc: "Fast absorption for maximum muscle recovery."
    },
    {
        id: 2,
        name: "Pure Creatine",
        price: "1800 ETB",
        rating: 5,
        image: "https://images.unsplash.com/photo-1579722820308-d74e571900a9?auto=format&fit=crop&q=80&w=400",
        desc: "Boost strength and power output."
    },
    {
        id: 3,
        name: "Pre-Workout Energy",
        price: "2200 ETB",
        rating: 4,
        image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=400",
        desc: "Explosive energy for your toughest sessions."
    }
];

export function Products() {
    return (
        <Section id="products" className="bg-black/50">
            <div className="text-center mb-16">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold text-white mb-4"
                >
                    Premium <span className="text-[var(--color-neon-gold)]">Fuel</span>
                </motion.h2>
                <p className="text-gray-400 max-w-xl mx-auto">
                    High-quality supplements available directly at Black Lion Gym.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {products.map((product, index) => (
                    <motion.div
                        key={product.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className="group relative bg-[var(--color-bg-card)] rounded-2xl overflow-hidden border border-white/5 hover:border-[var(--color-neon-gold)]/30 transition-all duration-300"
                    >
                        {/* Anti-gravity hover effect */}
                        <motion.div
                            whileHover={{ y: -8 }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="h-full flex flex-col"
                        >
                            <div className="aspect-[4/3] overflow-hidden bg-gray-800 relative">
                                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[var(--color-neon-gold)] border border-[var(--color-neon-gold)]/20">
                                    {product.price}
                                </div>
                            </div>

                            <div className="p-6 flex-1 flex flex-col">
                                <div className="flex gap-1 mb-2 text-[var(--color-neon-gold)]">
                                    {[...Array(product.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">{product.name}</h3>
                                <p className="text-gray-400 text-sm mb-4 flex-1">{product.desc}</p>

                                <button className="w-full py-3 rounded-lg bg-white/5 hover:bg-[var(--color-neon-gold)] hover:text-black border border-white/10 hover:border-transparent transition-all font-medium flex items-center justify-center gap-2 group-hover:shadow-[0_0_15px_rgba(255,215,0,0.4)]">
                                    <ShoppingCart size={18} /> Buy Now
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
