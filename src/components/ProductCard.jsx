import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Star, ShoppingCart, Heart } from 'lucide-react';

export default function ProductCard({ product }) {
  const { addToCart, wishlist, toggleWishlist } = useApp();

  const isWishlisted = wishlist.includes(product.id);
  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Choose first option if available
    const defaultColor = product.colors && product.colors.length > 0 ? product.colors[0] : "";
    const defaultSize = product.sizes && product.sizes.length > 0 ? product.sizes[0] : "";
    
    addToCart(product, 1, defaultColor, defaultSize);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <Link 
      to={`/product/${product.id}`}
      className="group relative flex flex-col justify-between overflow-hidden bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700/50 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300"
    >
      
      {/* Wishlist toggle button */}
      <button
        onClick={handleToggleWishlist}
        className="absolute top-3 right-3 p-1.5 rounded-full z-10 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-md border border-gray-100 dark:border-slate-700 hover:scale-110 active:scale-95 transition text-gray-400 hover:text-red-500"
        title="Add to Wishlist"
      >
        <Heart 
          size={18} 
          className={isWishlisted ? "fill-red-500 text-red-500" : "transition-colors duration-200"} 
        />
      </button>

      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-50 dark:bg-slate-900 border-b border-gray-100 dark:border-slate-700/50">
        <img 
          src={product.imageUrl} 
          alt={product.name}
          className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
        />

        {/* Discount Badge */}
        {discountPercent > 0 && (
          <span className="absolute bottom-3 left-3 px-2 py-0.5 text-[10px] font-bold text-white bg-red-500 rounded-lg">
            {discountPercent}% OFF
          </span>
        )}

        {/* Stock status overlay if out of stock */}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px] flex items-center justify-center">
            <span className="px-3 py-1 text-xs font-bold text-white bg-red-650 rounded-lg uppercase tracking-wider">
              Out of stock
            </span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div className="space-y-1">
          {/* Category */}
          <span className="text-[10px] uppercase font-bold tracking-wider text-amazon-orange">
            {product.category}
          </span>
          
          {/* Title */}
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-2 leading-tight group-hover:text-flipkart-blue dark:group-hover:text-blue-400 transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1">
            <div className="flex text-amber-400">
              <Star size={13} className="fill-amber-400 text-amber-400" />
            </div>
            <span className="text-xs font-bold text-gray-950 dark:text-white">{product.rating}</span>
            <span className="text-xs text-gray-400">({product.reviewsCount})</span>
          </div>
        </div>

        {/* Bottom Price & Add button row */}
        <div className="mt-3 pt-3 border-t border-gray-100 dark:border-slate-700/50 flex items-center justify-between gap-2">
          
          {/* Price */}
          <div className="flex flex-col">
            <span className="text-base font-extrabold text-gray-900 dark:text-white">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-gray-400 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Quick Add To Cart */}
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="p-2 bg-flipkart-blue hover:bg-blue-600 text-white rounded-xl shadow-md shadow-blue-500/10 hover:shadow-lg hover:shadow-blue-500/20 active:scale-95 disabled:bg-gray-200 disabled:dark:bg-slate-700 disabled:text-gray-400 disabled:shadow-none disabled:scale-100 transition duration-150 cursor-pointer"
            title="Quick add to cart"
          >
            <ShoppingCart size={16} />
          </button>

        </div>
      </div>

    </Link>
  );
}
