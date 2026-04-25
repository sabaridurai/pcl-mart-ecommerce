import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Star, Zap, Clock, ArrowRight, ShoppingBag } from 'lucide-react';

// Import your images
import bluetooth_headphones from '../assets/bluetooth_headphones.png';
import wired_headphones from '../assets/wired_headphones.png';
import true_wireless_earbuds from '../assets/true_wireless_earbuds.png';
import bluetooth_speakers from '../assets/bluetooth_speakers.png';
import soundbars from '../assets/soundbars.png';
import home_theatres from '../assets/home_theatres.png';
import set_top_box from '../assets/set_top_box.png';
import remote_control from '../assets/remote_control.png';
import tablets_with_call from '../assets/tablets_with_call.png';
import tablets_without_call from '../assets/tablets_without_call.png';
import mobile_memory_card from '../assets/mobile_memory_card.png';
import computer_storage_pendrive from '../assets/computer_storage_pendrive.png';
import mobile_storage_pendrive from '../assets/mobile_storage_pendrive.png';
import external_harddrive from '../assets/external_harddrive.png';
import internal_harddrive from '../assets/internal_harddrive.png';
import smart_bands from '../assets/smart_bands.png';
import smart_glasses from '../assets/smart_glasses.png';
import smart_assistants from '../assets/smart_assistants.png';
import smart_lights from '../assets/smart_lights.png';
import smart_cameras from '../assets/smart_cameras.png';
import smart_switches from '../assets/smart_switches.png';
import smart_door_locks from '../assets/smart_door_locks.png';
import sensors from '../assets/sensors.png';
import powerbank from '../assets/powerbank.png';
import plain_cases from '../assets/plain_cases.png';
import designer_cases from '../assets/designer_cases.png';
import camera_lens from '../assets/camera_lens.png';
import tablet_accessories from '../assets/tablet_accessories.png';
import mobile_cable from '../assets/mobile_cable.png';
import mobile_pouches from '../assets/mobile_pouches.png';
import mobile_flash from '../assets/mobile_flash.png';
import mobile_holder from '../assets/mobile_holder.png';
import mobile_usbgadget from '../assets/mobile_usbgadget.png';
import mobiles_combos from '../assets/mobiles_combos.png';
import laptops from '../assets/laptops.png';
import gaming_laptops from '../assets/gaming_laptops.png';
import desktop from '../assets/desktop.png';
import one_pcs from '../assets/one_pcs.png';
import tower_pcs from '../assets/tower_pcs.png';
import pc_finder from '../assets/pc_finder.png';
import printers from '../assets/printers.png';
import monitor from '../assets/monitor.png';
import projectors from '../assets/projectors.png';
import portable_projectors from '../assets/portable_projectors.png';
import ink_cartridges from '../assets/ink_cartridges.png';
import receipt_printers from '../assets/receipt_printers.png';
import lamination_machines from '../assets/lamination_machines.png';
import barcode_scanners from '../assets/barcode_scanners.png';
import currency_detectors from '../assets/currency_detectors.png';

const Category = () => {
  const [activeCategory, setActiveCategory] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef(null);
  const autoPlayRef = useRef(null);

  const categories = [
    {
      id: 1,
      title: "Audio",
      icon: "🎵",
      gradient: "from-blue-500 to-purple-600",
      bgGradient: "from-blue-50 to-purple-50",
      items: [
        { name: "Bluetooth Headphones", image: bluetooth_headphones, trending: true, discount: 25, rating: 4.5 },
        { name: "Wired Headphones", image: wired_headphones, discount: 15, rating: 4.2 },
        { name: "True Wireless Earbuds", image: true_wireless_earbuds, trending: true, discount: 30, rating: 4.7 },
        { name: "Bluetooth Speakers", image: bluetooth_speakers, discount: 20, rating: 4.3 },
        { name: "Soundbars", image: soundbars, discount: 35, rating: 4.6 },
        { name: "Home Theatres", image: home_theatres, discount: 40, rating: 4.8 },
        { name: "TV Streaming Device", image: set_top_box, discount: 10, rating: 4.1 },
        { name: "Remote Control", image: remote_control, discount: 5, rating: 4.0 },
      ]
    },
    {
      id: 2,
      title: "Tablets",
      icon: "📱",
      gradient: "from-green-500 to-blue-600",
      bgGradient: "from-green-50 to-blue-50",
      items: [
        { name: "Tablets With Call Facility", image: tablets_with_call, trending: true, discount: 20, rating: 4.4 },
        { name: "Tablets Without Call Facility", image: tablets_without_call, discount: 15, rating: 4.3 }
      ]
    },
    {
      id: 3,
      title: "Storage",
      icon: "💾",
      gradient: "from-orange-500 to-red-600",
      bgGradient: "from-orange-50 to-red-50",
      items: [
        { name: "Mobile Memory Card", image: mobile_memory_card, discount: 10, rating: 4.2 },
        { name: "Computer Storage Pendrive", image: computer_storage_pendrive, discount: 15, rating: 4.5 },
        { name: "Mobile Storage Pendrive", image: mobile_storage_pendrive, discount: 12, rating: 4.3 },
        { name: "External Harddrive", image: external_harddrive, trending: true, discount: 25, rating: 4.7 },
        { name: "Internal Harddrive", image: internal_harddrive, discount: 20, rating: 4.6 },
      ]
    },
    {
      id: 4,
      title: "Smart Wearables",
      icon: "⌚",
      gradient: "from-purple-500 to-pink-600",
      bgGradient: "from-purple-50 to-pink-50",
      items: [
        { name: "Smart Bands", image: smart_bands, trending: true, discount: 30, rating: 4.6 },
        { name: "Smart Glasses", image: smart_glasses, discount: 25, rating: 4.4 }
      ]
    },
    {
      id: 5,
      title: "Smart Home",
      icon: "🏠",
      gradient: "from-teal-500 to-cyan-600",
      bgGradient: "from-teal-50 to-cyan-50",
      items: [
        { name: "Smart Assistants", image: smart_assistants, trending: true, discount: 35, rating: 4.7 },
        { name: "Smart Lights", image: smart_lights, discount: 20, rating: 4.3 },
        { name: "Smart Cameras", image: smart_cameras, discount: 25, rating: 4.5 },
        { name: "Smart Switches", image: smart_switches, discount: 15, rating: 4.2 },
        { name: "Smart Door locks", image: smart_door_locks, discount: 30, rating: 4.6 },
        { name: "Sensors & Alarms", image: sensors, discount: 10, rating: 4.1 }
      ]
    },
    {
      id: 6,
      title: "Powerbank",
      icon: "🔋",
      gradient: "from-yellow-500 to-orange-600",
      bgGradient: "from-yellow-50 to-orange-50",
      items: [
        { name: "Powerbank", image: powerbank, trending: true, discount: 40, rating: 4.8 }
      ]
    },
    {
      id: 7,
      title: "Mobile Accessories",
      icon: "📱",
      gradient: "from-indigo-500 to-purple-600",
      bgGradient: "from-indigo-50 to-purple-50",
      items: [
        { name: "Plain Cases", image: plain_cases, discount: 15, rating: 4.2 },
        { name: "Designer Cases", image: designer_cases, trending: true, discount: 25, rating: 4.6 },
        { name: "Camera Lens Protectors", image: camera_lens, discount: 10, rating: 4.1 },
        { name: "Tablet Accessories", image: tablet_accessories, discount: 20, rating: 4.3 },
        { name: "Mobile Cable", image: mobile_cable, discount: 5, rating: 4.0 },
        { name: "Mobile Pouches", image: mobile_pouches, discount: 15, rating: 4.2 },
      ]
    },
    {
      id: 8,
      title: "Laptop & Desktop",
      icon: "💻",
      gradient: "from-blue-500 to-cyan-600",
      bgGradient: "from-blue-50 to-cyan-50",
      items: [
        { name: "Laptops", image: laptops, trending: true, discount: 30, rating: 4.7 },
        { name: "Gaming Laptops", image: gaming_laptops, discount: 40, rating: 4.9 },
        { name: "Desktop PCs", image: desktop, discount: 25, rating: 4.5 },
        { name: "All In One PCs", image: one_pcs, discount: 20, rating: 4.4 },
        { name: "Tower PCs", image: tower_pcs, discount: 15, rating: 4.3 },
        { name: "PC Finder", image: pc_finder, discount: 10, rating: 4.1 }
      ]
    },
    {
      id: 9,
      title: "Computer Peripherals",
      icon: "🖨️",
      gradient: "from-gray-500 to-blue-600",
      bgGradient: "from-gray-50 to-blue-50",
      items: [
        { name: "Printers", image: printers, discount: 25, rating: 4.4 },
        { name: "Monitors", image: monitor, trending: true, discount: 30, rating: 4.7 },
        { name: "Projectors", image: projectors, discount: 35, rating: 4.6 },
        { name: "Portable Projectors", image: portable_projectors, discount: 20, rating: 4.3 },
        { name: "Ink Cartridges", image: ink_cartridges, discount: 15, rating: 4.2 },
        { name: "Receipt Printers", image: receipt_printers, discount: 10, rating: 4.1 },
      ]
    },
  ];

  // Check if mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const scroll = (direction) => {
    if (containerRef.current) {
      const newIndex = direction === 'right'
        ? (activeCategory + 1) % categories.length
        : (activeCategory - 1 + categories.length) % categories.length;

      setActiveCategory(newIndex);

      const scrollAmount = containerRef.current.offsetWidth * newIndex;
      containerRef.current.scrollTo({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    autoPlayRef.current = setInterval(() => {
      if (!isHovered) {
        scroll('right');
      }
    }, 5000);

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [activeCategory, isHovered]);

  const stopAutoPlay = () => {
    setIsHovered(true);
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
    }
  };

  const resumeAutoPlay = () => {
    setIsHovered(false);
    autoPlayRef.current = setInterval(() => {
      scroll('right');
    }, 5000);
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-8 md:py-12 bg-gradient-to-br from-gray-25 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 md:mb-12 gap-4">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-2xl shadow-lg transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <ShoppingBag className="w-6 h-6 md:w-8 md:h-8 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>
            </div>
            <div>
              <h2 className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Shop by Category
              </h2>
              <p className="text-gray-600 mt-1 text-sm md:text-base">Discover amazing products across all categories</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-xs md:text-sm text-gray-500 bg-white/80 backdrop-blur-sm rounded-full px-3 py-2 border border-gray-200">
              <Clock className="w-3 h-3 md:w-4 md:h-4" />
              <span>Auto-scroll {isHovered ? 'Paused' : 'Active'}</span>
            </div>
            
            <button className="group flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-2 md:py-3 px-4 md:px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-sm md:text-base">
              <span>View All</span>
              <ArrowRight className="w-3 h-3 md:w-4 md:h-4 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        <div className="relative">
          {/* Navigation Arrows */}
          <button
            onClick={() => {
              scroll('left');
              stopAutoPlay();
            }}
            onMouseLeave={resumeAutoPlay}
            className="absolute left-2 md:left-4 top-1/2 z-20 bg-white/90 backdrop-blur-sm shadow-2xl rounded-full p-2 md:p-3 hover:bg-white transform -translate-y-1/2 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300 hover:scale-110 border border-gray-200"
          >
            <ChevronLeft className="w-4 h-4 md:w-6 md:h-6 text-gray-700" />
          </button>

          <button
            onClick={() => {
              scroll('right');
              stopAutoPlay();
            }}
            onMouseLeave={resumeAutoPlay}
            className="absolute right-2 md:right-4 top-1/2 z-20 bg-white/90 backdrop-blur-sm shadow-2xl rounded-full p-2 md:p-3 hover:bg-white transform -translate-y-1/2 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300 hover:scale-110 border border-gray-200"
          >
            <ChevronRight className="w-4 h-4 md:w-6 md:h-6 text-gray-700" />
          </button>

          {/* Categories Carousel */}
          <div
            ref={containerRef}
            className="overflow-hidden rounded-2xl"
            onMouseEnter={stopAutoPlay}
            onMouseLeave={resumeAutoPlay}
          >
            <div className="flex transition-transform duration-500 ease-out">
              {categories.map((category, idx) => (
                <div
                  key={category.id}
                  className="flex-none w-full px-2 md:px-4"
                >
                  {/* Category Header */}
                  <div className="flex items-center justify-center mb-6 md:mb-8">
                    <div className={`bg-gradient-to-r ${category.gradient} p-3 md:p-4 rounded-2xl shadow-lg transform rotate-3 hover:rotate-0 transition-transform duration-300`}>
                      <span className="text-2xl md:text-3xl">{category.icon}</span>
                    </div>
                    <div className="ml-3 md:ml-4 text-center md:text-left">
                      <h3 className={`text-xl md:text-2xl font-bold bg-gradient-to-r ${category.gradient} bg-clip-text text-transparent`}>
                        {category.title}
                      </h3>
                      <p className="text-gray-500 text-xs md:text-sm mt-1">
                        {category.items.length} products available
                      </p>
                    </div>
                  </div>

                  {/* Category Items Grid */}
                  <div className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4 lg:gap-6`}>
                    {category.items.map((item, index) => (
                      <div
                        key={index}
                        className="group relative bg-white rounded-xl md:rounded-2xl p-3 md:p-4 cursor-pointer transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl border border-gray-100 hover:border-transparent"
                      >
                        {/* Badges */}
                        <div className="absolute top-2 left-2 right-2 flex flex-wrap gap-1 z-10">
                          {item.trending && (
                            <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg flex items-center">
                              <Zap className="w-2 h-2 md:w-3 md:h-3 inline mr-1" />
                              Trending
                            </div>
                          )}
                          
                          {item.discount && (
                            <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                              {item.discount}% OFF
                            </div>
                          )}
                        </div>

                        {/* Image Container */}
                        <div className="relative mb-3 md:mb-4">
                          <div className={`w-16 h-16 md:w-20 md:h-20 mx-auto bg-gradient-to-br ${category.bgGradient} rounded-xl md:rounded-2xl p-3 group-hover:from-blue-50 group-hover:to-purple-50 transition-all duration-300 shadow-inner`}>
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-300"
                              loading="lazy"
                            />
                          </div>
                          
                          {/* Rating */}
                          <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 shadow-sm flex items-center space-x-1">
                            <Star className="w-2 h-2 md:w-3 md:h-3 fill-yellow-400 text-yellow-400" />
                            <span className="text-xs font-bold text-gray-700">{item.rating}</span>
                          </div>
                        </div>

                        {/* Item Name */}
                        <span className="text-xs md:text-sm font-semibold text-gray-800 text-center block group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300 leading-tight line-clamp-2">
                          {item.name}
                        </span>

                        {/* Hover Arrow */}
                        <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-full p-1 shadow-lg">
                            <ArrowRight className="w-2 h-2 md:w-3 md:h-3 text-white" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Progress Indicators */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 mt-6 md:mt-8">
            {categories.map((_, idx) => (
              <button
                key={idx}
                className={`relative rounded-full transition-all duration-500 focus:outline-none group ${
                  idx === activeCategory 
                    ? 'w-6 md:w-8 bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg' 
                    : 'w-2 bg-gray-300 hover:bg-gray-400'
                } h-2`}
                onClick={() => {
                  setActiveCategory(idx);
                  const scrollAmount = containerRef.current.offsetWidth * idx;
                  containerRef.current.scrollTo({
                    left: scrollAmount,
                    behavior: 'smooth'
                  });
                  stopAutoPlay();
                }}
                onMouseLeave={resumeAutoPlay}
              >
                {/* Tooltip */}
                <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                  <div className="bg-gray-900 text-white text-xs rounded py-1 px-2 whitespace-nowrap">
                    {categories[idx].title}
                  </div>
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Quick Category Navigation */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mt-8 md:mt-12">
          {categories.slice(0, 6).map((category, index) => (
            <button
              key={category.id}
              onClick={() => {
                setActiveCategory(index);
                const scrollAmount = containerRef.current.offsetWidth * index;
                containerRef.current.scrollTo({
                  left: scrollAmount,
                  behavior: 'smooth'
                });
                stopAutoPlay();
              }}
              className={`flex items-center space-x-2 px-3 md:px-4 py-2 md:py-3 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                activeCategory === index
                  ? `bg-gradient-to-r ${category.gradient} text-white shadow-lg`
                  : 'bg-white text-gray-700 border border-gray-200 hover:border-transparent hover:shadow-md'
              }`}
            >
              <span className="text-sm md:text-base">{category.icon}</span>
              <span className="text-xs md:text-sm font-medium whitespace-nowrap">{category.title}</span>
            </button>
          ))}
        </div>

        {/* Gradient Background Elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-500/5 to-purple-600/5 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-green-500/5 to-cyan-600/5 rounded-full blur-3xl -z-10"></div>
      </div>
    </div>
  );
};

export default Category;