import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-black border-t border-white/10 pt-16 pb-8 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-[var(--color-neon-gold)]/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-white">BLACK <span className="text-[var(--color-neon-gold)]">LION</span></h3>
                        <p className="text-gray-400 max-w-xs">
                            Premium fitness coaching and boxing training by Mubarak Hasen. Unleash your potential in a cinematic, high-performance environment.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-semibold text-white">Quick Links</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li><a href="#about" className="hover:text-[var(--color-neon-gold)] transition-colors">About Me</a></li>
                            <li><a href="#services" className="hover:text-[var(--color-neon-gold)] transition-colors">Services</a></li>
                            <li><a href="#products" className="hover:text-[var(--color-neon-gold)] transition-colors">Supplements</a></li>
                            <li><a href="#gallery" className="hover:text-[var(--color-neon-gold)] transition-colors">Transformation Gallery</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-semibold text-white">Contact</h4>
                        <div className="flex items-start gap-3 text-gray-400">
                            <MapPin className="shrink-0 text-[var(--color-neon-gold)]" size={20} />
                            <span>Konel JB Building, 3rd Floor<br />Addis Ababa, Ethiopia</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-400">
                            <Phone className="shrink-0 text-[var(--color-neon-gold)]" size={20} />
                            <span>0991289526</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-400">
                            <Mail className="shrink-0 text-[var(--color-neon-gold)]" size={20} />
                            <span>contact@blacklion.gym</span>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Black Lion Gym. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="text-gray-400 hover:text-[#1877F2] transition-colors"><Facebook size={24} /></a>
                        <a href="#" className="text-gray-400 hover:text-[#E4405F] transition-colors"><Instagram size={24} /></a>
                        <a href="#" className="text-gray-400 hover:text-[#1DA1F2] transition-colors"><Twitter size={24} /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
