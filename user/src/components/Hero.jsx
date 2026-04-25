import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { FaArrowRight, FaShoppingBag, FaTag, FaClock } from 'react-icons/fa';
import hero_ban_1 from '../assets/hero_ban_empty.png';
import hero_ban_2 from '../assets/hero_ban_empty1.png';
import hero_ban_i9 from '../assets/i9.png';
import hero_ban_3 from '../assets/hero_ban_empty2.png';
import hero_ban_4 from '../assets/hero_ban_empty3.png';
import hero_ban_5 from '../assets/hero_ban_empty1.png';
import hero_ban_6 from '../assets/hero_ban_empty2.png';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const Hero = () => {
    const heroSlides = [
        { 
            image: hero_ban_1,
            title: "Summer Tech Festival",
            subtitle: "Up to 60% OFF on Latest Gadgets & Electronics",
            buttonText: "Shop Now",
            badge: "HOT DEAL",
            discount: "60% OFF",
            gradient: "from-blue-600/90 to-purple-700/90"
        },
        { 
            image: hero_ban_i9,
            title: "i9 Processor Launch",
            subtitle: "Experience Pro level CPU",
            buttonText: "Explore CPU",
            badge: "NEW",
            discount: "40% OFF",
            gradient: "from-green-600/90 to-blue-700/90"
        },
        { 
            image: hero_ban_3,
            title: "Smart Home Revolution",
            subtitle: "Automate Your Life with Cutting-Edge Technology",
            buttonText: "Discover Smart Home",
            badge: "TRENDING",
            discount: "35% OFF",
            gradient: "from-purple-600/90 to-pink-700/90"
        },
        { 
            image: hero_ban_4,
            title: "Gaming Paradise",
            subtitle: "Ultimate Gaming Gear for Pro Players",
            buttonText: "Game On",
            badge: "BEST SELLER",
            discount: "50% OFF",
            gradient: "from-red-600/90 to-orange-700/90"
        },
        { 
            image: hero_ban_5,
            title: "Mobile Accessories",
            subtitle: "Protect and Enhance Your Devices",
            buttonText: "Browse Accessories",
            badge: "POPULAR",
            discount: "30% OFF",
            gradient: "from-indigo-600/90 to-purple-700/90"
        },
        { 
            image: hero_ban_6,
            title: "Office Essentials",
            subtitle: "Boost Your Productivity with Premium Gear",
            buttonText: "Shop Office",
            badge: "LIMITED TIME",
            discount: "45% OFF",
            gradient: "from-teal-600/90 to-blue-700/90"
        }
    ];

    return (
        <div className="w-full relative">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 z-20"></div>
            
            <Swiper
                spaceBetween={0}
                centeredSlides={true}
                autoplay={{
                    delay: 6000,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                    dynamicBullets: true,
                    renderBullet: function (index, className) {
                        return `<span class="${className} bg-white/80 hover:bg-white w-3 h-3 rounded-full transition-all duration-300"></span>`;
                    },
                }}
                navigation={{
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                }}
                modules={[Autoplay, Pagination, Navigation]}
                className="hero-swiper group"
                speed={800}
                loop={true}
            >
                {heroSlides.map((slide, index) => (
                    <SwiperSlide key={index} className="relative">
                        {/* Background Image with Overlay */}
                        <div className="w-full relative pb-[40%] min-h-[400px] md:min-h-[500px] lg:min-h-[600px]">
                            <img
                                src={slide.image}
                                alt={`Hero slide ${index + 1}`}
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                            
                            {/* Gradient Overlay */}
                            <div className={`absolute inset-0 bg-gradient-to-r ${slide.gradient} mix-blend-multiply`}></div>
                            
                            {/* Pattern Overlay */}
                            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-black/10 to-black/20"></div>
                        </div>

                        {/* Content Overlay */}
                        <div className="absolute inset-0 flex items-center z-10">
                            <div className="container mx-auto px-4">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                                    {/* Text Content */}
                                    <div className="text-white space-y-6 animate-fade-in-up">
                                        {/* Badge */}
                                        <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 border border-white/30">
                                            <FaTag className="text-yellow-400 animate-pulse" />
                                            <span className="font-bold text-sm uppercase tracking-wider">
                                                {slide.badge}
                                            </span>
                                            <div className="flex items-center space-x-1 bg-red-500 px-2 py-1 rounded-full">
                                                <FaClock className="text-xs" />
                                                <span className="text-xs font-bold">LIMITED</span>
                                            </div>
                                        </div>

                                        {/* Title */}
                                        <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight drop-shadow-2xl">
                                            {slide.title.split(' ').map((word, i) => (
                                                <span key={i} className="inline-block mr-2 last:mr-0">
                                                    {word}
                                                </span>
                                            ))}
                                        </h1>

                                        {/* Subtitle */}
                                        <p className="text-xl md:text-2xl lg:text-3xl text-white/90 font-light leading-relaxed drop-shadow-lg max-w-2xl">
                                            {slide.subtitle}
                                        </p>

                                        {/* Discount Badge */}
                                        <div className="inline-flex items-center space-x-4">
                                            <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-3 rounded-2xl shadow-2xl transform rotate-[-2deg] hover:rotate-0 transition-transform duration-300">
                                                <span className="text-2xl md:text-3xl font-black block">
                                                    {slide.discount}
                                                </span>
                                                <span className="text-sm font-medium">SPECIAL OFFER</span>
                                            </div>
                                        </div>

                                        {/* CTA Buttons */}
                                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                            <button className="group relative bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl flex items-center justify-center space-x-3">
                                                <FaShoppingBag className="text-lg" />
                                                <span className="text-lg">{slide.buttonText}</span>
                                                <FaArrowRight className="transform group-hover:translate-x-1 transition-transform duration-300" />
                                            </button>
                                            
                                            <button className="group relative bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 border-2 border-white/30 hover:border-white/50 shadow-2xl">
                                                <span className="text-lg">Learn More</span>
                                            </button>
                                        </div>

                                        {/* Additional Info */}
                                        <div className="flex items-center space-x-6 text-white/80 text-sm pt-4">
                                            <div className="flex items-center space-x-2">
                                                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                                                <span>Free Shipping</span>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                                                <span>24/7 Support</span>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                                                <span>Secure Payment</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Optional: Image/Graphic on larger screens */}
                                    <div className="hidden lg:flex justify-center items-center">
                                        <div className="relative">
                                            {/* Animated floating elements */}
                                            <div className="absolute -top-4 -right-4 w-20 h-20 bg-yellow-400/20 rounded-full blur-xl animate-pulse"></div>
                                            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-blue-400/20 rounded-full blur-xl animate-pulse delay-1000"></div>
                                            <div className="relative bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                                                <div className="text-center space-y-3">
                                                    <div className="text-4xl font-black text-white">
                                                        {slide.discount.split('%')[0]}
                                                        <span className="text-2xl">%</span>
                                                    </div>
                                                    <div className="text-white/80 font-semibold">OFF</div>
                                                    <div className="text-sm text-white/60">Limited Time Offer</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Scroll Indicator */}
                        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
                            <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
                                <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}

                {/* Custom Navigation Arrows - Smaller Version */}
<div className="swiper-button-next !text-white !w-10 !h-10 !rounded-full !bg-black/40 hover:!bg-black/60 backdrop-blur-sm !right-3 !transition-all !duration-300 group-hover:opacity-100 opacity-0"></div>
<div className="swiper-button-prev !text-white !w-10 !h-10 !rounded-full !bg-black/40 hover:!bg-black/60 backdrop-blur-sm !left-3 !transition-all !duration-300 group-hover:opacity-100 opacity-0"></div>
                {/* Progress Bar */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20 z-10">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-purple-600 swiper-progress-bar"></div>
                </div>
            </Swiper>

            {/* CSS for custom progress bar */}
            <style jsx>{`
                .hero-swiper {
                    --swiper-theme-color: #ffffff;
                    --swiper-navigation-size: 24px;
                }
                
                .swiper-progress-bar {
                    width: 100%;
                    animation: progressBar 6s linear infinite;
                    transform-origin: left;
                }
                
                @keyframes progressBar {
                    0% { transform: scaleX(0); }
                    100% { transform: scaleX(1); }
                }
                
                .animate-fade-in-up {
                    animation: fadeInUp 1s ease-out;
                }
                
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </div>
    );
};

export default Hero;