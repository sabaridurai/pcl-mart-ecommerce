import React, { useState, useEffect, useCallback } from 'react';
import config from '../pages/config';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { ChevronLeft, ChevronRight, Star, Eye, ShoppingBag } from 'lucide-react';

const ProductCard = ({ product, onImageLoad }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const { ref, inView } = useInView({
    threshold: 0,
    triggerOnce: true
  });

  const handleImageLoad = () => {
    setImageLoaded(true);
    onImageLoad(product.pid);
  };

  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = '/default-product-image.png';
    setImageLoaded(true);
  };

  const navigate = useNavigate();

  return (
    <div
      ref={ref}
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 flex-shrink-0 w-72 mx-3 cursor-pointer group border border-gray-100"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
        {!imageLoaded && (
          <div className="w-full h-48 bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse rounded-t-xl" />
        )}
        {inView && (
          <img
            src={product.product_thumbnail}
            alt={product.product_name}
            className={`w-full h-48 object-cover transition-all duration-700 ${
              imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            } ${isHovered ? 'scale-110' : 'scale-100'}`}
            loading="lazy"
            onLoad={handleImageLoad}
            onError={handleImageError}
            width={288}
            height={192}
          />
        )}
        
        {/* Featured Badge */}
        {product.is_featured && (
          <div className="absolute top-3 left-3">
            <span className="bg-gradient-to-r from-amber-400 to-amber-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg flex items-center gap-1">
              <Star className="w-3 h-3 fill-current" />
              Featured
            </span>
          </div>
        )}
        
        {/* Hover Overlay */}
        <div className={`absolute inset-0 bg-black bg-opacity-20 transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`} />
        
        {/* Quick Action Button */}
        <button
          onClick={() => navigate(`/product/${product.pid}`)}
          className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white text-blue-600 px-6 py-3 rounded-full font-semibold transition-all duration-300 shadow-lg ${
            isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
          } hover:bg-blue-600 hover:text-white hover:scale-110 flex items-center gap-2`}
        >
          <Eye className="w-4 h-4" />
          Quick View
        </button>
      </div>

      <div className="p-6 relative">
        {/* Decorative accent */}
        <div className="absolute top-0 left-6 w-12 h-1 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full -translate-y-1/2" />
        
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 leading-tight">
          {product.product_name}
        </h3>
        
        <p className="text-gray-500 mb-3 text-sm font-medium uppercase tracking-wide">
          {product.product_type}
        </p>
        
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-gray-900">₹{product.unit_price}</span>
            {product.original_price && product.original_price !== product.unit_price && (
              <span className="text-sm text-gray-400 line-through">₹{product.original_price}</span>
            )}
          </div>
          
          {product.rating && (
            <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-full">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span className="text-xs font-semibold text-amber-700">{product.rating}</span>
            </div>
          )}
        </div>

        <button
          onClick={() => navigate(`/product/${product.pid}`)}
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group/btn"
        >
          <ShoppingBag className="w-4 h-4 transition-transform group-hover/btn:scale-110" />
          View Details
        </button>
      </div>
    </div>
  );
};

const LatestProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [loadedImages, setLoadedImages] = useState(new Set());
  const [scrollPosition, setScrollPosition] = useState(0);
  const [showScrollButtons, setShowScrollButtons] = useState(false);

  const formatPrice = useCallback((price) => {
    if (typeof price === 'string') {
      price = parseFloat(price.replace(/[^\d.-]/g, ''));
    }
    return typeof price === 'number' && !isNaN(price) ? price.toFixed(2) : '0.00';
  }, []);

  const getProcessedThumbnailUrl = useCallback((thumbnailPath) => {
    if (!thumbnailPath) {
      return '/default-product-image.png';
    }
    if (thumbnailPath.startsWith('http')) {
      return thumbnailPath;
    }
    return `${config.apiUrl.replace(/\/+$/, '')}/${thumbnailPath.replace(/^\/+/, '')}`;
  }, []);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await axios.get(`${config.apiUrl}/active_products`);

      if (!response.data || !Array.isArray(response.data.products)) {
        throw new Error('Invalid response format');
      }

      const activeProducts = response.data.products
        .filter((product) => product.active_status === true)
        .map((product) => ({
          ...product,
          product_thumbnail: getProcessedThumbnailUrl(product.product_thumbnail),
          unit_price: formatPrice(product.unit_price),
        }));

      setProducts(activeProducts);
      setShowScrollButtons(activeProducts.length > 3);
    } catch (error) {
      console.error('Error fetching products:', error);
      setError('Failed to load products. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, [formatPrice, getProcessedThumbnailUrl]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleImageLoad = (productId) => {
    setLoadedImages(prev => new Set([...prev, productId]));
  };

  const scroll = (direction) => {
    const container = document.getElementById('product-container');
    const scrollAmount = 304; // Width of card + margin
    if (container) {
      const newPosition = direction === 'left'
        ? Math.max(0, scrollPosition - scrollAmount)
        : Math.min(container.scrollWidth - container.clientWidth, scrollPosition + scrollAmount);

      container.scrollTo({
        left: newPosition,
        behavior: 'smooth'
      });
      setScrollPosition(newPosition);
    }
  };

  const LoadingSkeleton = () => (
    <div className="flex gap-6 overflow-hidden">
      {[...Array(4)].map((_, index) => (
        <div key={index} className="flex-shrink-0 w-72">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
            <div className="h-48 bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse" />
            <div className="p-6">
              <div className="h-4 bg-gray-200 rounded mb-3 animate-pulse" />
              <div className="h-3 bg-gray-200 rounded w-2/3 mb-4 animate-pulse" />
              <div className="flex justify-between items-center mb-4">
                <div className="h-6 bg-gray-200 rounded w-1/3 animate-pulse" />
                <div className="h-4 bg-gray-200 rounded w-1/4 animate-pulse" />
              </div>
              <div className="h-12 bg-gray-200 rounded animate-pulse" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center py-16">
        <div className="container mx-auto px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Latest Collection</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto rounded-full" />
            <p className="text-gray-600 mt-4 text-lg">Discover our premium products</p>
          </div>
          <LoadingSkeleton />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center p-8 bg-white rounded-2xl shadow-xl max-w-md mx-4">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Oops! Something went wrong</h3>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={fetchProducts}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-16">
      <div className="container mx-auto px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Latest Products
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto rounded-full mb-4" />
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover our carefully curated collection of premium products designed to elevate your experience
          </p>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-700 mb-2">No Products Available</h3>
            <p className="text-gray-500">Check back later for new arrivals!</p>
          </div>
        ) : (
          <div className="relative">
            {showScrollButtons && (
              <>
                <button
                  onClick={() => scroll('left')}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white p-3 rounded-full shadow-xl z-10 hover:bg-gray-50 transition-all duration-300 hover:scale-110 border border-gray-100"
                >
                  <ChevronLeft className="w-6 h-6 text-gray-700" />
                </button>

                <button
                  onClick={() => scroll('right')}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white p-3 rounded-full shadow-xl z-10 hover:bg-gray-50 transition-all duration-300 hover:scale-110 border border-gray-100"
                >
                  <ChevronRight className="w-6 h-6 text-gray-700" />
                </button>
              </>
            )}

            <div
              id="product-container"
              className="flex overflow-x-hidden scroll-smooth gap-6 relative pb-4"
              style={{ scrollSnapType: 'x mandatory' }}
            >
              {products.map((product) => (
                <ProductCard
                  key={product.pid}
                  product={product}
                  onImageLoad={handleImageLoad}
                />
              ))}
            </div>
          </div>
        )}

        {/* View All Products CTA */}
        {products.length > 0 && (
          <div className="text-center mt-12">
            <button className="bg-white text-gray-700 border border-gray-300 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-lg">
              View All Products
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LatestProducts;