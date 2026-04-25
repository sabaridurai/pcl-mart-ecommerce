import React, { useState } from 'react';
import assets from '../assets/pcl_mart.svg';
import { 
    ArrowUp, 
    MessageCircle, 
    Phone, 
    Mail, 
    MapPin, 
    HeadphonesIcon,
    Shield,
    Truck,
    RefreshCw,
    BadgeCheck,
    Gift,
    Star,
    Clock,
    TrendingUp,
    User,
    Heart,
    Package,
    FileText,
    Send
} from 'lucide-react';

const Footer = () => {
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle newsletter subscription
        console.log('Subscribed:', email);
        setEmail('');
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const socialLinks = [
        { 
            name: 'Twitter', 
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
            ), 
            url: '#' 
        },
        { 
            name: 'LinkedIn', 
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.5 21.5h-5v-13h5v13zM4 6.5C2.5 6.5 1.5 5.3 1.5 4s1-2.4 2.5-2.4c1.6 0 2.5 1 2.6 2.5 0 1.4-1 2.5-2.6 2.5zm11.5 6c-1 0-2 1-2 2v7h-5v-13h5V10s1.6-1.5 4-1.5c3 0 5 2.2 5 6.3v6.7h-5v-7c0-1-1-2-2-2z" />
                </svg>
            ), 
            url: '#' 
        },
        { 
            name: 'YouTube', 
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M21.582,6.186c-0.23-0.86-0.908-1.538-1.768-1.768C18.254,4,12,4,12,4S5.746,4,4.186,4.418 c-0.86,0.23-1.538,0.908-1.768,1.768C2,7.746,2,12,2,12s0,4.254,0.418,5.814c0.23,0.86,0.908,1.538,1.768,1.768 C5.746,20,12,20,12,20s6.254,0,7.814-0.418c0.861-0.23,1.538-0.908,1.768-1.768C22,16.254,22,12,22,12S22,7.746,21.582,6.186z M10,15.464V8.536L16,12L10,15.464z" />
                </svg>
            ), 
            url: '#' 
        },
        { 
            name: 'Pinterest', 
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.627 0-12 5.372-12 12 0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                </svg>
            ), 
            url: '#' 
        },
        { 
            name: 'Instagram', 
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
            ), 
            url: '#' 
        },
        { 
            name: 'Facebook', 
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
            ), 
            url: '#' 
        },
    ];

    return (
        <footer className="relative font-sans bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 left-0 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
                <div className="absolute top-0 right-0 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
                <div className="absolute bottom-0 left-1/2 w-72 h-72 bg-cyan-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
            </div>

            {/* Trust Badges */}
            <div className="relative bg-white/10 backdrop-blur-sm border-b border-white/20">
                <div className="container mx-auto px-4 py-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        <div className="flex flex-col items-center space-y-2">
                            <Shield className="w-8 h-8 text-green-400" />
                            <span className="text-sm font-semibold">Secure Payment</span>
                            <span className="text-xs text-gray-300">100% Protected</span>
                        </div>
                        <div className="flex flex-col items-center space-y-2">
                            <Truck className="w-8 h-8 text-blue-400" />
                            <span className="text-sm font-semibold">Free Shipping</span>
                            <span className="text-xs text-gray-300">Over $50</span>
                        </div>
                        <div className="flex flex-col items-center space-y-2">
                            <RefreshCw className="w-8 h-8 text-orange-400" />
                            <span className="text-sm font-semibold">Easy Returns</span>
                            <span className="text-xs text-gray-300">30 Days Policy</span>
                        </div>
                        <div className="flex flex-col items-center space-y-2">
                            <HeadphonesIcon className="w-8 h-8 text-purple-400" />
                            <span className="text-sm font-semibold">24/7 Support</span>
                            <span className="text-xs text-gray-300">Always Here</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="relative pt-12 pb-8">
                <div className="container mx-auto px-4 max-w-7xl">
                    {/* Top Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
                        {/* Brand Column */}
                        <div className="lg:col-span-2">
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="bg-white p-3 rounded-2xl shadow-lg">
                                    <img src={assets} alt="PCL Mart" className="h-10" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                                        JB IT Solution
                                    </h2>
                                    <p className="text-gray-300 text-sm">Your Trusted Tech Partner</p>
                                </div>
                            </div>
                            <p className="text-gray-300 mb-6 leading-relaxed">
                                We provide the latest technology products with guaranteed quality and exceptional customer service. 
                                Your satisfaction is our top priority.
                            </p>
                            <div className="flex space-x-4">
                                {socialLinks.map((social, index) => (
                                    <a
                                        key={social.name}
                                        href={social.url}
                                        className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
                                        aria-label={social.name}
                                    >
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Special Column */}
                        <div>
                            <h3 className="text-lg font-semibold mb-6 flex items-center space-x-2">
                                <Gift className="w-5 h-5 text-cyan-400" />
                                <span>Featured</span>
                            </h3>
                            <ul className="space-y-3">
                                {['Flash Deal', 'Featured Products', 'Latest Products', 'Best Selling', 'Top Rated'].map((item) => (
                                    <li key={item}>
                                        <a href="#" className="text-gray-300 hover:text-cyan-400 transition-all duration-300 flex items-center space-x-2 group">
                                            <Star className="w-3 h-3 text-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                                            <span className="text-sm">{item}</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Account Column */}
                        <div>
                            <h3 className="text-lg font-semibold mb-6 flex items-center space-x-2">
                                <User className="w-5 h-5 text-blue-400" />
                                <span>Account & Info</span>
                            </h3>
                            <ul className="space-y-3">
                                {[
                                    { name: 'Profile Info', icon: User },
                                    { name: 'Wish List', icon: Heart },
                                    { name: 'Track Order', icon: Package },
                                    { name: 'Refund Policy', icon: RefreshCw },
                                    { name: 'Return Policy', icon: FileText },
                                    { name: 'Shipping Policy', icon: Truck }
                                ].map((item) => (
                                    <li key={item.name}>
                                        <a href="#" className="text-gray-300 hover:text-blue-400 transition-all duration-300 flex items-center space-x-2 group">
                                            <item.icon className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                            <span className="text-sm">{item.name}</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Newsletter Column */}
                        <div>
                            <h3 className="text-lg font-semibold mb-6 flex items-center space-x-2">
                                <Send className="w-5 h-5 text-purple-400" />
                                <span>Newsletter</span>
                            </h3>
                            <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                                Subscribe to get exclusive offers and latest updates
                            </p>
                            <form onSubmit={handleSubmit} className="space-y-3">
                                <div className="relative">
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Enter your email"
                                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
                                        required
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
                                >
                                    <span>Subscribe</span>
                                    <Send className="w-4 h-4" />
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Contact Section */}
                    <div className="border-t border-white/20 pt-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <div>
                                <h3 className="text-lg font-semibold mb-6 flex items-center space-x-2">
                                    <HeadphonesIcon className="w-5 h-5 text-green-400" />
                                    <span>Start A Conversation</span>
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="flex items-center space-x-3 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300">
                                        <div className="p-2 bg-green-500/20 rounded-lg">
                                            <Phone className="w-5 h-5 text-green-400" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-300">Phone</p>
                                            <p className="font-semibold">+91 00000 - 00000</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-3 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300">
                                        <div className="p-2 bg-blue-500/20 rounded-lg">
                                            <Mail className="w-5 h-5 text-blue-400" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-300">Email</p>
                                            <p className="font-semibold">sample@gmail.com</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-3 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300">
                                        <div className="p-2 bg-purple-500/20 rounded-lg">
                                            <BadgeCheck className="w-5 h-5 text-purple-400" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-300">Support</p>
                                            <p className="font-semibold">Support Ticket</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold mb-6 flex items-center space-x-2">
                                    <MapPin className="w-5 h-5 text-orange-400" />
                                    <span>Our Location</span>
                                </h3>
                                <div className="flex items-start space-x-3 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300">
                                    <div className="p-2 bg-orange-500/20 rounded-lg mt-1">
                                        <MapPin className="w-5 h-5 text-orange-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-300">Address</p>
                                        <p className="font-semibold leading-relaxed">
                                            No.2/ 156, 1st Floor, abcdefgh-ijklmnop qrst,
                                            <br />abc, xxx-56
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Footer */}
            <div className="relative bg-black/30 backdrop-blur-sm border-t border-white/10 py-6">
                <div className="container mx-auto px-4 max-w-7xl">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                            <p className="text-sm text-gray-300">© 2025 JB IT Solution. All rights reserved.</p>
                        </div>

                        <div className="flex items-center space-x-6">
                            <a href="/terms-conditions" className="text-sm text-gray-300 hover:text-cyan-400 transition-colors">
                                Terms & Conditions
                            </a>
                            <a href="/privacy-policy" className="text-sm text-gray-300 hover:text-cyan-400 transition-colors">
                                Privacy Policy
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Floating Action Buttons */}
            <button
                onClick={scrollToTop}
                className="fixed bottom-6 right-6 bg-gradient-to-r from-cyan-500 to-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-2xl z-50 transition-all duration-300 transform hover:scale-110 hover:shadow-xl"
                aria-label="Scroll to top"
            >
                <ArrowUp className="w-5 h-5" />
            </button>

            <a 
                href="#" 
                className="fixed bottom-20 right-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-2xl z-50 transition-all duration-300 transform hover:scale-110 hover:shadow-xl"
                aria-label="Chat with us"
            >
                <MessageCircle className="w-5 h-5" />
            </a>
        </footer>
    );
};

export default Footer;