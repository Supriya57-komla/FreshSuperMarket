import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import { Laptop, Shirt, Coffee, BookOpen, Sparkles, ChevronLeft, ChevronRight, ArrowRight, Flame, ShoppingBag } from 'lucide-react';

const HERO_SLIDES = [
  {
    title: "Supercharge Your Audio Experience",
    subtitle: "Up to 30% Off Premium ANC Headphones",
    description: "Get the Echo SoundWave Pro and block out distractions. High-res sound meets long battery life.",
    bgColor: "from-slate-900 to-slate-800",
    textColor: "text-white",
    ctaText: "Shop Electronics",
    ctaLink: "/search?category=Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=60"
  },
  {
    title: "Step Into Style",
    subtitle: "New Season Sneakers & Apparel",
    description: "Elevate your daily look with Retro Leather Sneakers and Classic Denim Jackets. Comfort-first styles.",
    bgColor: "from-blue-900 to-indigo-850",
    textColor: "text-white",
    ctaText: "Explore Fashion",
    ctaLink: "/search?category=Fashion",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&auto=format&fit=crop&q=60"
  },
  {
    title: "Master Your Morning Brew",
    subtitle: "Premium Espresso Machines & Gadgets",
    description: "Bring the coffeehouse home. Extract rich, full-bodied espresso with Italian 15-bar pump power.",
    bgColor: "from-teal-950 to-emerald-900",
    textColor: "text-white",
    ctaText: "Browse Home Goods",
    ctaLink: "/search?category=Home%20%26%20Kitchen",
    image: "https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?w=800&auto=format&fit=crop&q=60"
  }
];

const QUICK_CATEGORIES = [
  { name: "Electronics", icon: Laptop, color: "bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400" },
  { name: "Fashion", icon: Shirt, color: "bg-pink-50 text-pink-600 dark:bg-pink-950/40 dark:text-pink-400" },
  { name: "Home & Kitchen", icon: Coffee, color: "bg-orange-50 text-orange-600 dark:bg-orange-950/40 dark:text-orange-400" },
  { name: "Books", icon: BookOpen, color: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400" },
  { name: "Beauty", icon: Sparkles, color: "bg-purple-50 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400" }
];

export default function Home() {
  const { products, getRecommendations, recentlyViewed } = useApp();
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-play carousel slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % HERO_SLIDES.length);
  };

  // Get Deals (products with originalPrice > price)
  const deals = products.filter(p => p.originalPrice && p.stock > 0).slice(0, 4);

  // Get Recommendations
  const recommendations = getRecommendations(4);

  // Map recentlyViewed IDs to actual product objects
  const recentlyViewedProducts = recentlyViewed
    .map(id => products.find(p => p.id === id))
    .filter(Boolean)
    .slice(0, 4);

  return (
    <div className="space-y-10 pb-16 bg-gray-50 dark:bg-slate-900 min-h-screen">
      
      {/* 1. Hero Slideshow Carousel */}
      <div className="relative w-full h-[320px] md:h-[420px] overflow-hidden bg-slate-950">
        
        {/* Carousel Slides */}
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 w-full h-full flex transition-opacity duration-700 ease-in-out ${
              idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            {/* Banner Content Container */}
            <div className={`w-full h-full bg-gradient-to-r ${slide.bgColor} ${slide.textColor} flex flex-col md:flex-row items-center justify-between px-8 md:px-16 lg:px-24 py-8 gap-6 relative`}>
              
              {/* Text Area */}
              <div className="flex-1 max-w-xl text-left space-y-3 md:space-y-4 z-10">
                <span className="inline-block px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-amazon-yellow bg-amazon-blue/50 rounded-full">
                  Featured Promotion
                </span>
                <h1 className="text-2xl md:text-4xl lg:text-5xl font-black font-outfit tracking-tight leading-tight">
                  {slide.title}
                </h1>
                <p className="text-sm md:text-lg font-bold text-gray-300">
                  {slide.subtitle}
                </p>
                <p className="text-xs md:text-sm text-gray-450 line-clamp-2 hidden sm:block">
                  {slide.description}
                </p>
                <div>
                  <Link 
                    to={slide.ctaLink}
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-amazon-yellow hover:bg-amazon-yellowHover text-amazon-blue font-bold rounded-xl text-sm transition shadow-lg shadow-black/20 hover:scale-102 active:scale-98"
                  >
                    <ShoppingBag size={16} />
                    {slide.ctaText}
                  </Link>
                </div>
              </div>

              {/* Image Area */}
              <div className="absolute right-0 top-0 bottom-0 md:relative w-1/2 md:w-1/2 max-w-[200px] sm:max-w-xs md:max-w-md h-full shrink-0 flex items-center justify-center opacity-25 sm:opacity-40 md:opacity-100 pointer-events-none md:pointer-events-auto">
                <img 
                  src={slide.image} 
                  alt={slide.title}
                  className="max-h-[160px] md:max-h-[300px] object-cover rounded-2xl shadow-2xl border border-white/10"
                />
              </div>

            </div>
          </div>
        ))}

        {/* Carousel controls */}
        <button 
          onClick={handlePrevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/30 text-white hover:bg-black/50 transition cursor-pointer"
        >
          <ChevronLeft size={20} />
        </button>
        <button 
          onClick={handleNextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/30 text-white hover:bg-black/50 transition cursor-pointer"
        >
          <ChevronRight size={20} />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-2 h-2 rounded-full transition ${idx === currentSlide ? "bg-white scale-125" : "bg-white/40"}`}
            />
          ))}
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-6 space-y-12">

        {/* 2. Category Quick Links */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold font-outfit text-gray-900 dark:text-white flex items-center gap-2">
            Browse Categories
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {QUICK_CATEGORIES.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <button
                  key={idx}
                  onClick={() => navigate(`/search?category=${cat.name}`)}
                  className="flex items-center gap-3 p-4 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700/50 rounded-2xl shadow-sm hover:shadow-md hover:border-flipkart-blue dark:hover:border-blue-500 transition duration-200 text-left cursor-pointer group"
                >
                  <div className={`p-3 rounded-xl ${cat.color} group-hover:scale-110 transition duration-200`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 dark:text-white">{cat.name}</h3>
                    <span className="text-[10px] text-gray-400">View Catalog</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Deals of the Day */}
        {deals.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold font-outfit text-gray-900 dark:text-white flex items-center gap-2">
                <Flame className="text-red-500 fill-red-500" size={20} />
                Deals of the Day
              </h2>
              <Link 
                to="/search?deals=true" 
                className="text-xs font-bold text-flipkart-blue dark:text-blue-400 hover:underline flex items-center gap-1"
              >
                View all deals
                <ArrowRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {deals.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

        {/* 4. Recommended for You */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold font-outfit text-gray-900 dark:text-white">
              Recommended for You
            </h2>
          </div>
          <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {recommendations.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>

        {/* 5. Recently Viewed */}
        {recentlyViewedProducts.length > 0 && (
          <div className="space-y-4 p-6 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700/50 rounded-2xl shadow-sm">
            <h2 className="text-xl font-bold font-outfit text-gray-900 dark:text-white">
              Recently Viewed Products
            </h2>
            <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {recentlyViewedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
