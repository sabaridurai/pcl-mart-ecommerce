import React, { useState, useContext, useEffect, useRef } from 'react';
import { FaPhone, FaRegHeart, FaSearch, FaStore, FaShoppingBag } from 'react-icons/fa';
import { IoMdArrowDropdown, IoMdArrowForward } from 'react-icons/io';
import { IoLogInOutline, IoCartOutline, IoLogOutOutline } from "react-icons/io5";
import { HiMenu } from 'react-icons/hi';
import { CgProfile } from "react-icons/cg";
import { BiCategory } from "react-icons/bi";
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import config from '../pages/config';
import assets from '../assets/pcl_mart.svg';

const categories = {
    "Audio": {
        "All": [],
        "Bluetooth Headphones": [],
        "Wired Headphones": [],
        "True Wireless Earbuds": [],
        "Bluetooth Speakers": [],
        "Soundbars": [],
        "Home Theatres": [],
        "TV Streaming Device": [],
        "Remote Control": [],
        "Headphones Pouch & Case Covers": []
    },
    "Tablets": {
        "All": [],
        "Tablets With Call Facility": [],
        "Tablets Without Call Facility": []
    },
    "Storage": {
        "All": [],
        "Mobile Memory Card": [],
        "Computer Storage Pendrive": [],
        "Mobile Storage Pendrive": [],
        "External HardDrive": [],
        "Internal HardDrive": []
    },
    "Smart Wearables": {
        "All": [],
        "Smart Bands": [],
        "Smart Glasses": []
    },
    "Smart Home automation": {
        "All": [],
        "Smart Assistants": [],
        "Smart Lights": [],
        "Smart Cameras": [],
        "Smart Switches": [],
        "Smart Door locks": [],
        "Sensors & Alarms": []
    },
    "Powerbank": {
        "All": [],
        "Powerbank": []
    },
    "MobileAccessory": {
        "All": [],
        "Plain Cases": [],
        "Designer Cases": [],
        "Camera Lens Protectors": [],
        "Tablet Accessories": [],
        "Mobile Cable": [],
        "Mobile Pouches": [],
        "Mobile Flash": [],
        "Mobile Holder": [],
        "Mobile USBGadget": [],
        "Mobiles Accessories Combos": []
    },
    "Laptop and Desktop": {
        "All": [],
        "Laptops": [],
        "Gaming Laptops": [],
        "Desktop PCs": [],
        "All In One PCs": [],
        "Tower PCs": [],
        "PC Finder": []
    },
    "Computer Peripherals": {
        "All": [],
        "Printers": [],
        "Monitors": [],
        "Projectors": [],
        "Portable Projectors": [],
        "Ink Cartridges": [],
        "Ink Bottles": [],
        "Receipt Printers": [],
        "Lamination Machines": [],
        "Barcode Scanners": [],
        "Currency Detectors": []
    }
};

const NavButton = ({ icon, text, to, showTextOnMobile = false, onClick, badgeCount }) => {
    const content = (
        <div className="relative flex items-center p-1.5 md:p-2 hover:bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg transition-all duration-300 group">
            <span className="text-lg md:text-xl text-gray-700 group-hover:text-blue-600 transition-colors">{icon}</span>
            <span className={`ml-1.5 text-xs font-medium ${showTextOnMobile ? 'block' : 'hidden'} md:block text-gray-700 group-hover:text-blue-600 transition-colors`}>
                {text}
            </span>
            {badgeCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center animate-pulse">
                    {badgeCount}
                </span>
            )}
        </div>
    );

    return onClick ? (
        <div className="cursor-pointer" onClick={onClick}>
            {content}
        </div>
    ) : (
        <Link to={to} className="block">
            {content}
        </Link>
    );
};

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
    const [isCategoryOpen, setIsCategoryOpen] = useState(false);
    const [activeCategory, setActiveCategory] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [cartItemsCount, setCartItemsCount] = useState(3);
    const [wishlistCount, setWishlistCount] = useState(2);
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const categoryMenuRef = useRef(null);
    const profileMenuRef = useRef(null);

    const handleLogout = async () => {
        try {
            const response = await fetch(`${config.apiUrl}/logout`, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                }
            });

            if (response.ok) {
                localStorage.removeItem('token');
                logout();
                navigate('/login');
            } else {
                console.error('Logout failed');
            }
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (isProfileMenuOpen && profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
                setIsProfileMenuOpen(false);
            }
            if (isCategoryOpen && categoryMenuRef.current && !categoryMenuRef.current.contains(event.target)) {
                setIsCategoryOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isProfileMenuOpen, isCategoryOpen]);

    const ProfileMenu = () => (
        <div ref={profileMenuRef} className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl shadow-2xl z-50 py-2 border border-gray-100 transform transition-all duration-200 scale-95 hover:scale-100">
            <div className="px-3 py-2 border-b border-gray-100">
                <p className="font-semibold text-gray-800 text-sm">Welcome back!</p>
                <p className="text-xs text-gray-600 truncate">{user?.email || 'User'}</p>
            </div>
            <Link
                to="/profile"
                className="flex items-center px-3 py-2 hover:bg-blue-50 transition-colors group"
                onClick={() => setIsProfileMenuOpen(false)}
            >
                <CgProfile className="mr-2 text-lg text-gray-600 group-hover:text-blue-600" />
                <span className="text-sm text-gray-700 group-hover:text-blue-600">My Profile</span>
            </Link>
            <Link
                to="/orders"
                className="flex items-center px-3 py-2 hover:bg-blue-50 transition-colors group"
                onClick={() => setIsProfileMenuOpen(false)}
            >
                <FaShoppingBag className="mr-2 text-base text-gray-600 group-hover:text-blue-600" />
                <span className="text-sm text-gray-700 group-hover:text-blue-600">My Orders</span>
            </Link>
            <div
                className="flex items-center px-3 py-2 hover:bg-red-50 transition-colors group cursor-pointer"
                onClick={() => {
                    handleLogout();
                    setIsProfileMenuOpen(false);
                }}
            >
                <IoLogOutOutline className="mr-2 text-lg text-gray-600 group-hover:text-red-600" />
                <span className="text-sm text-gray-700 group-hover:text-red-600">Logout</span>
            </div>
        </div>
    );

    const CategoryMenu = () => (
        <div 
            ref={categoryMenuRef}
            className="absolute left-0 top-full z-50 w-full md:w-[800px] bg-white shadow-2xl rounded-xl border border-gray-100 flex transform transition-all duration-200"
            onMouseLeave={() => setActiveCategory(null)}
        >
            <div className="w-full md:w-64 border-r border-gray-100 bg-gradient-to-b from-blue-50 to-white rounded-l-xl">
                <ul className="py-2">
                    {Object.keys(categories).map((category) => (
                        <li
                            key={category}
                            className={`px-4 py-2 flex items-center justify-between cursor-pointer transition-all duration-200 group ${
                                activeCategory === category 
                                    ? 'bg-white shadow-sm border-l-3 border-blue-600 -ml-1' 
                                    : 'hover:bg-white hover:shadow-sm'
                            }`}
                            onMouseEnter={() => setActiveCategory(category)}
                        >
                            <span className={`text-sm font-medium group-hover:text-blue-600 ${
                                activeCategory === category ? 'text-blue-600' : 'text-gray-700'
                            }`}>{category}</span>
                            <IoMdArrowForward className={`text-gray-400 transform transition-transform ${
                                activeCategory === category ? 'translate-x-1 text-blue-600' : 'group-hover:translate-x-1'
                            }`} />
                        </li>
                    ))}
                </ul>
            </div>

            {activeCategory && (
                <div className="hidden md:block flex-1 bg-white p-4 rounded-r-xl">
                    <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b border-gray-100">
                        {activeCategory}
                    </h3>
                    <ul className="grid grid-cols-2 gap-3">
                        {Object.keys(categories[activeCategory]).map((subCategory) => (
                            <li
                                key={subCategory}
                                className="group cursor-pointer transition-all duration-200"
                            >
                                <div className="flex items-center p-2 rounded-lg hover:bg-blue-50 hover:shadow-sm transition-all">
                                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2 group-hover:scale-150 transition-transform"></div>
                                    <span className="text-sm text-gray-700 group-hover:text-blue-600 group-hover:font-medium">
                                        {subCategory}
                                    </span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            <div className="md:hidden w-full bg-white">
                {activeCategory && (
                    <>
                        <div className="px-4 py-3 border-b border-gray-100 bg-blue-50">
                            <h3 className="text-base font-semibold text-gray-800">{activeCategory}</h3>
                        </div>
                        <ul className="py-2 max-h-80 overflow-y-auto">
                            {Object.keys(categories[activeCategory]).map((subCategory) => (
                                <li
                                    key={subCategory}
                                    className="px-4 py-2 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors text-sm"
                                >
                                    {subCategory}
                                </li>
                            ))}
                        </ul>
                    </>
                )}
            </div>
        </div>
    );

    return (
        <nav className="w-full shadow-lg sticky top-0 z-40 bg-white">
            {/* Top Bar - Compact */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-1.5">
                <div className="container mx-auto px-4">
                    <div className="flex flex-wrap items-center justify-between text-xs">
                        <div className="flex items-center space-x-2">
                            <FaPhone className="text-white text-xs" />
                            <a href="tel:+1234567890" className="hover:text-blue-200 transition-colors">
                                +1 234 567 890
                            </a>
                            <span className="text-blue-200">•</span>
                            <span className="text-blue-200">Free shipping over $50</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="relative group">
                                <select className="appearance-none bg-transparent pr-5 cursor-pointer focus:outline-none border-r border-blue-400 pr-3 text-xs">
                                    <option>USD</option>
                                    <option>EUR</option>
                                    <option>GBP</option>
                                </select>
                                <IoMdArrowDropdown className="absolute right-0 top-1/2 -translate-y-1/2 text-blue-200 text-xs" />
                            </div>
                            <div className="relative group">
                                <select className="appearance-none bg-transparent pr-5 cursor-pointer focus:outline-none text-xs">
                                    <option>English</option>
                                    <option>Spanish</option>
                                    <option>French</option>
                                </select>
                                <IoMdArrowDropdown className="absolute right-0 top-1/2 -translate-y-1/2 text-blue-200 text-xs" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Navigation - Compact */}
            <div className="bg-white border-b border-gray-100">
                <div className="container mx-auto px-4 py-2">
                    <div className="flex items-center justify-between gap-3">
                        {/* Logo */}
                        <div className="flex items-center flex-shrink-0">
                            <Link to="/" className="group">
                                <div className="flex items-center space-x-2">
                                    <img src={assets} alt="PCL Mart" className="h-8 transition-transform group-hover:scale-105" />
                                    <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                        JB IT Solution
                                    </span>
                                </div>
                            </Link>
                        </div>

                        {/* Search Bar */}
                        <div className="flex-1 max-w-2xl mx-4">
                            <div className="relative group">
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search for products, brands, and more..."
                                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-200 text-sm"
                                />
                                <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-blue-500 to-purple-600 p-1.5 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200">
                                    <FaSearch className="text-white text-sm" />
                                </button>
                            </div>
                        </div>

                        {/* Action Icons */}
                        <div className="flex items-center space-x-1">
                            <button
                                className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                aria-label="Toggle menu"
                            >
                                <HiMenu className="text-xl text-gray-700" />
                            </button>

                            <div className="hidden md:flex items-center space-x-0">
                                {!user ? (
                                    <NavButton icon={<IoLogInOutline />} text="Login" to="/login" />
                                ) : (
                                    <div className="relative">
                                        <NavButton
                                            icon={<CgProfile />}
                                            text="Account"
                                            onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                                        />
                                        {isProfileMenuOpen && <ProfileMenu />}
                                    </div>
                                )}
                                <NavButton 
                                    icon={<FaRegHeart />} 
                                    text="Wishlist" 
                                    to="/wishlist" 
                                    badgeCount={wishlistCount}
                                />
                            </div>

                            <NavButton 
                                icon={<IoCartOutline />} 
                                text="Cart" 
                                to="/cart" 
                                showTextOnMobile={true} 
                                badgeCount={cartItemsCount}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Menu Bar */}
            <div className="bg-white border-b border-gray-100 shadow-sm">
                <div className="container mx-auto px-4">
                    {/* Mobile Menu */}
                    <div className="md:hidden transition-all duration-200">
                        {isMenuOpen && (
                            <div className="py-3 space-y-1 bg-white rounded-lg shadow-lg mt-1">
                                {!user ? (
                                    <NavButton icon={<IoLogInOutline />} text="Login" to="/login" showTextOnMobile={true} />
                                ) : (
                                    <>
                                        <NavButton icon={<CgProfile />} text="Profile" to="/profile" showTextOnMobile={true} />
                                        <NavButton icon={<FaShoppingBag />} text="Orders" to="/orders" showTextOnMobile={true} />
                                        <div
                                            className="flex items-center p-2 hover:bg-red-50 rounded-lg cursor-pointer transition-colors"
                                            onClick={handleLogout}
                                        >
                                            <IoLogOutOutline className="text-lg text-gray-600" />
                                            <span className="ml-2 text-sm font-medium text-gray-700">Logout</span>
                                        </div>
                                    </>
                                )}
                                <NavButton icon={<FaRegHeart />} text="Wishlist" to="/wishlist" showTextOnMobile={true} />
                                
                                <div className="border-t border-gray-100 pt-3 mt-3">
                                    <button
                                        className="flex items-center justify-between w-full p-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg"
                                        onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                                    >
                                        <div className="flex items-center space-x-2">
                                            <BiCategory className="text-blue-600" />
                                            <span className="font-semibold text-gray-800 text-sm">All Categories</span>
                                        </div>
                                        <IoMdArrowDropdown className={`transition-transform duration-200 ${isCategoryOpen ? 'rotate-180' : ''}`} />
                                    </button>
                                    {isCategoryOpen && <CategoryMenu />}

                                    <div className="grid grid-cols-2 gap-1.5 mt-3">
                                        <Link to="/" className="p-2 text-center bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors text-sm">Shop</Link>
                                        <Link to="/brands" className="p-2 text-center bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors text-sm">Brands</Link>
                                        <Link to="/discount-products" className="p-2 text-center bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors text-sm">Deals</Link>
                                        <Link to="/manufacturers-sellers" className="p-2 text-center bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors text-sm">Sellers</Link>
                                    </div>
                                    
                                    <Link 
                                        to="/seller/login" 
                                        className="flex items-center justify-center space-x-1.5 w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-2 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 mt-3 text-sm font-semibold"
                                    >
                                        <FaStore className="text-xs" />
                                        <span>Become a Seller</span>
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center justify-between py-2">
                        <div className="flex items-center space-x-6">
                            <div className="relative group" ref={categoryMenuRef}>
                                <button
                                    className="flex items-center space-x-1.5 px-3 py-1.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 text-sm font-semibold"
                                    onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                                >
                                    <BiCategory className="text-base" />
                                    <span>All Categories</span>
                                    <IoMdArrowDropdown className={`transition-transform duration-200 ${isCategoryOpen ? 'rotate-180' : ''}`} />
                                </button>
                                {isCategoryOpen && <CategoryMenu />}
                            </div>
                            <Link to="/" className="font-medium text-gray-700 hover:text-blue-600 transition-colors px-2 py-1.5 rounded-lg hover:bg-blue-50 text-sm">Shop</Link>
                            <Link to="/brands" className="font-medium text-gray-700 hover:text-blue-600 transition-colors px-2 py-1.5 rounded-lg hover:bg-blue-50 text-sm">Brands</Link>
                            <Link to="/discount-products" className="font-medium text-gray-700 hover:text-blue-600 transition-colors px-2 py-1.5 rounded-lg hover:bg-blue-50 text-sm">Today's Deals</Link>
                            <Link to="/manufacturers-sellers" className="font-medium text-gray-700 hover:text-blue-600 transition-colors px-2 py-1.5 rounded-lg hover:bg-blue-50 text-sm">Top Sellers</Link>
                        </div>
                        <Link
                            to="/seller/login"
                            className="flex items-center space-x-1.5 bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-1.5 rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200 text-sm font-semibold"
                        >
                            <FaStore className="text-xs" />
                            <span>Sell on JB Mart</span>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;