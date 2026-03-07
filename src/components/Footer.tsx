import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, Send } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-white pt-24 pb-12 px-6 border-t border-gray-100">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Info */}
                    <div className="space-y-6">
                        <Link href="/" className="text-3xl font-black tracking-tighter text-foreground">
                            RENTAL
                        </Link>
                        <p className="text-muted leading-relaxed">
                            We provide the best luxury car rental service for your trips and events. Experience the road like never before.
                        </p>
                        <div className="flex space-x-4">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <Link key={i} href="#" className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-muted hover:text-accent hover:border-accent transition-all">
                                    <Icon size={18} />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-6">
                        <h4 className="text-lg font-black tracking-tighter uppercase">Quick Links</h4>
                        <ul className="space-y-4">
                            {["Rent Now", "Car Collection", "Contact Us", "Terms of Service", "Privacy Policy"].map((link) => (
                                <li key={link}>
                                    <Link href="#" className="text-muted hover:text-accent transition-colors font-medium">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Categories */}
                    <div className="space-y-6">
                        <h4 className="text-lg font-black tracking-tighter uppercase">Categories</h4>
                        <ul className="space-y-4">
                            {["Luxury Cars", "Premium SUVs", "Modern Vans", "Electric Fleet"].map((link) => (
                                <li key={link}>
                                    <Link href="#" className="text-muted hover:text-accent transition-colors font-medium">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="space-y-6">
                        <h4 className="text-lg font-black tracking-tighter uppercase">Newsletter</h4>
                        <p className="text-muted">Stay updated with our latest offers and collections.</p>
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all font-medium"
                            />
                            <button className="absolute right-2 top-2 w-10 h-10 bg-foreground text-white rounded-xl flex items-center justify-center hover:bg-foreground/90 transition-colors">
                                <Send size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6 text-sm font-bold text-muted/60 uppercase tracking-widest">
                    <p>© 2024 RENTAL. All rights reserved.</p>
                    <div className="flex space-x-8">
                        <Link href="#" className="hover:text-accent transition-colors">Support</Link>
                        <Link href="#" className="hover:text-accent transition-colors">Contact</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
