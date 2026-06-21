import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import { Star, ShoppingCart, Heart, Plus, Minus, Check, MessageSquare, AlertTriangle, ArrowLeft } from 'lucide-react';

export default function ProductDetails() {
  const { id } = useParams();
  const productId = Number(id);
  const { 
    products, 
    reviews, 
    wishlist, 
    toggleWishlist, 
    addToCart, 
    addToRecentlyViewed, 
    addReview, 
    getRecommendations 
  } = useApp();

  const product = products.find(p => p.id === productId);

  // Selected Options state
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  
  // Review form state
  const [ratingInput, setRatingInput] = useState(5);
  const [commentInput, setCommentInput] = useState('');
  const [reviewMessage, setReviewMessage] = useState('');

  // Track product view on mount or ID change
  useEffect(() => {
    if (product) {
      addToRecentlyViewed(product.id);
      
      // Reset defaults
      setSelectedColor(product.colors && product.colors.length > 0 ? product.colors[0] : '');
      setSelectedSize(product.sizes && product.sizes.length > 0 ? product.sizes[0] : '');
      setQuantity(1);
      setCommentInput('');
      setReviewMessage('');
      
      // Scroll to top
      window.scrollTo(0, 0);
    }
  }, [productId, product]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-4 dark:bg-slate-900 min-h-[60vh] flex flex-col items-center justify-center">
        <AlertTriangle className="text-red-500" size={48} />
        <h2 className="text-2xl font-bold font-outfit text-gray-900 dark:text-white">Product Not Found</h2>
        <p className="text-sm text-gray-550 dark:text-slate-400">The product you are looking for does not exist or has been removed.</p>
        <Link to="/search" className="px-5 py-2.5 bg-flipkart-blue hover:bg-blue-600 text-white rounded-xl text-sm font-bold shadow-md shadow-blue-500/10">
          Back to Catalog
        </Link>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(product.id);
  const productReviews = reviews.filter(r => r.productId === product.id);
  const recommendedList = getRecommendations(4, product.category, product.id);
  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor, selectedSize);
    
    // Simple visual feedback
    const originalText = "Add to Cart";
    // We could toast, but let's just show an alert or set a temporary state if desired. For now, standard context works.
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!commentInput.trim()) {
      setReviewMessage('Please write a review comment.');
      return;
    }
    addReview(product.id, ratingInput, commentInput.trim());
    setCommentInput('');
    setReviewMessage('Review submitted successfully! Thank you.');
    setTimeout(() => setReviewMessage(''), 3000);
  };

  return (
    <div className="bg-gray-50 dark:bg-slate-900 min-h-screen pb-16">
      
      {/* Breadcrumbs / Back button */}
      <div className="max-w-7xl mx-auto px-4 lg:px-6 pt-6">
        <Link 
          to="/search"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-flipkart-blue dark:text-slate-400 dark:hover:text-blue-400 transition"
        >
          <ArrowLeft size={14} /> Back to Products
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6 space-y-12">
        
        {/* Main Details Card */}
        <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700/50 rounded-2xl shadow-sm p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Left Column: Image & Feature Bullets */}
            <div className="space-y-6">
              <div className="relative aspect-square overflow-hidden bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-700 rounded-2xl">
                <img 
                  src={product.imageUrl} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                />
                {discountPercent > 0 && (
                  <span className="absolute top-4 left-4 px-3 py-1 text-xs font-extrabold text-white bg-red-500 rounded-lg">
                    {discountPercent}% OFF
                  </span>
                )}
              </div>

              {/* Specs / Features */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider border-b border-gray-100 dark:border-slate-700 pb-2">
                  Key Product Features
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-650 dark:text-slate-350">
                  {product.features && product.features.length > 0 ? (
                    product.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check size={14} className="text-emerald-500 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))
                  ) : (
                    <>
                      <li className="flex items-center gap-2">
                        <Check size={14} className="text-emerald-500 shrink-0" />
                        <span>Premium materials & finishing</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check size={14} className="text-emerald-500 shrink-0" />
                        <span>Built for durability & high utility</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check size={14} className="text-emerald-500 shrink-0" />
                        <span>Compact, elegant and modern aesthetics</span>
                      </li>
                    </>
                  )}
                </ul>
              </div>
            </div>

            {/* Right Column: Title, Prices, Selectors, Checkout buttons */}
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="inline-block px-2.5 py-0.5 text-[10px] uppercase font-bold tracking-widest text-flipkart-blue bg-flipkart-blue/10 dark:text-blue-400 dark:bg-blue-500/10 rounded-full">
                  {product.category}
                </span>
                <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white leading-tight font-outfit">
                  {product.name}
                </h1>
                
                {/* Rating summary */}
                <div className="flex items-center gap-2 text-sm">
                  <div className="flex text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star 
                        key={i} 
                        size={15} 
                        className={i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-gray-300 dark:text-slate-655"} 
                      />
                    ))}
                  </div>
                  <span className="font-bold text-gray-900 dark:text-white">{product.rating}</span>
                  <span className="text-gray-400 font-semibold">|</span>
                  <a href="#reviews" className="text-flipkart-blue dark:text-blue-400 hover:underline font-semibold text-xs">
                    {productReviews.length} Customer Reviews
                  </a>
                </div>
              </div>

              {/* Price Details */}
              <div className="p-4 bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-700/50 rounded-2xl flex items-baseline justify-between gap-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-black text-gray-900 dark:text-white">${product.price.toFixed(2)}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-450 line-through">${product.originalPrice.toFixed(2)}</span>
                  )}
                </div>
                {product.originalPrice && (
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 dark:text-emerald-400 px-2 py-0.5 rounded-lg">
                    Save ${(product.originalPrice - product.price).toFixed(2)}
                  </span>
                )}
              </div>

              {/* Option Selectors */}
              <div className="space-y-4">
                {/* Colors */}
                {product.colors && product.colors.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Select Color: <span className="text-gray-900 dark:text-white">{selectedColor}</span></span>
                    <div className="flex gap-2">
                      {product.colors.map(color => (
                        <button
                          key={color}
                          onClick={() => setSelectedColor(color)}
                          className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition ${
                            selectedColor === color 
                              ? "bg-flipkart-blue text-white border-flipkart-blue shadow-md shadow-blue-500/10"
                              : "bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-700 dark:text-slate-300 hover:bg-gray-50"
                          }`}
                        >
                          {color}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Sizes */}
                {product.sizes && product.sizes.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Select Size: <span className="text-gray-900 dark:text-white">{selectedSize}</span></span>
                    <div className="flex gap-2">
                      {product.sizes.map(size => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition ${
                            selectedSize === size 
                              ? "bg-flipkart-blue text-white border-flipkart-blue shadow-md shadow-blue-500/10"
                              : "bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-700 dark:text-slate-300 hover:bg-gray-50"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity Picker & Stock Info */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Quantity:</span>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-gray-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800">
                      <button
                        onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                        disabled={product.stock === 0}
                        className="p-2 hover:bg-gray-50 dark:hover:bg-slate-700 text-gray-550 rounded-l-xl transition disabled:opacity-50"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="px-4 text-sm font-bold text-gray-800 dark:text-slate-100">{quantity}</span>
                      <button
                        onClick={() => setQuantity(prev => Math.min(product.stock, prev + 1))}
                        disabled={product.stock === 0 || quantity >= product.stock}
                        className="p-2 hover:bg-gray-50 dark:hover:bg-slate-700 text-gray-550 rounded-r-xl transition disabled:opacity-50"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    {/* Stock status tag */}
                    <div>
                      {product.stock === 0 ? (
                        <span className="text-xs font-bold text-red-500">Currently Out of Stock</span>
                      ) : product.stock <= 5 ? (
                        <span className="text-xs font-bold text-amber-500">Only {product.stock} left in stock - order soon!</span>
                      ) : (
                        <span className="text-xs font-semibold text-emerald-500">In Stock ({product.stock} available)</span>
                      )}
                    </div>
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                {/* Add to Cart */}
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className="flex-1 py-3 bg-flipkart-blue hover:bg-blue-600 disabled:bg-gray-250 disabled:dark:bg-slate-700 disabled:text-gray-400 text-white font-bold rounded-xl shadow-lg shadow-blue-500/10 hover:shadow-xl hover:shadow-blue-500/20 active:scale-98 transition flex items-center justify-center gap-2 text-sm cursor-pointer"
                >
                  <ShoppingCart size={18} />
                  Add to Cart
                </button>

                {/* Wishlist toggle */}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`px-4 py-3 rounded-xl border font-bold text-sm transition flex items-center justify-center gap-2 cursor-pointer ${
                    isWishlisted 
                      ? "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900 text-red-650 dark:text-red-400 shadow-md shadow-red-500/5 hover:scale-101"
                      : "bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-700 dark:text-slate-200 hover:bg-gray-50"
                  }`}
                >
                  <Heart size={18} className={isWishlisted ? "fill-red-500 text-red-500" : ""} />
                  {isWishlisted ? "Wishlisted" : "Add to Wishlist"}
                </button>
              </div>

            </div>

          </div>
        </div>

        {/* Reviews Section */}
        <div id="reviews" className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700/50 rounded-2xl shadow-sm p-6 md:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Reviews Summary Stats */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold font-outfit text-gray-900 dark:text-white flex items-center gap-2">
                <MessageSquare size={20} className="text-flipkart-blue" />
                Customer Ratings
              </h2>
              <div className="flex items-center gap-4">
                <span className="text-5xl font-black text-gray-900 dark:text-white font-outfit">{product.rating}</span>
                <div className="space-y-1">
                  <div className="flex text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={16} className={i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-gray-300 dark:text-slate-700"} />
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 dark:text-slate-400">{productReviews.length} product reviews</p>
                </div>
              </div>

              {/* Simple distribution bars */}
              <div className="space-y-2 pt-2 text-xs font-semibold text-gray-650 dark:text-slate-350">
                {[5, 4, 3, 2, 1].map(stars => {
                  const count = productReviews.filter(r => r.rating === stars).length;
                  const percent = productReviews.length > 0 ? (count / productReviews.length) * 100 : stars === 5 ? 70 : stars === 4 ? 20 : 5;
                  return (
                    <div key={stars} className="flex items-center gap-3">
                      <span className="w-12 text-right">{stars} star</span>
                      <div className="flex-1 h-2 bg-gray-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-amber-400 rounded-full" style={{ width: `${percent}%` }} />
                      </div>
                      <span className="w-8 text-gray-400 text-right">{Math.round(percent)}%</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* List of Reviews (Scrollable if many) */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Review Input Form */}
              <div className="p-5 bg-gray-50 dark:bg-slate-900/60 border border-gray-150 dark:border-slate-700/60 rounded-xl space-y-4">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white font-outfit">Write a Customer Review</h3>
                {reviewMessage && (
                  <p className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 dark:text-emerald-400 p-2.5 rounded-lg border border-emerald-100 dark:border-emerald-900/30">
                    {reviewMessage}
                  </p>
                )}
                <form onSubmit={handleReviewSubmit} className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-gray-500">Select Rating:</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map(stars => (
                        <button
                          key={stars}
                          type="button"
                          onClick={() => setRatingInput(stars)}
                          className="text-amber-400 hover:scale-110 active:scale-95 transition cursor-pointer"
                        >
                          <Star 
                            size={20} 
                            className={stars <= ratingInput ? "fill-amber-400 text-amber-400" : "text-gray-300 dark:text-slate-700"} 
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <textarea
                    rows="3"
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    placeholder="What did you like or dislike about this product? Tell other shoppers..."
                    className="w-full p-3 text-xs bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-flipkart-blue/50 focus:border-flipkart-blue dark:text-white"
                  />

                  <button
                    type="submit"
                    className="px-4 py-2 bg-flipkart-blue hover:bg-blue-600 text-white rounded-lg text-xs font-bold shadow-md shadow-blue-500/10 cursor-pointer"
                  >
                    Submit Review
                  </button>
                </form>
              </div>

              {/* Reviews List */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white border-b border-gray-100 dark:border-slate-700 pb-2">
                  Top Customer Feedbacks
                </h3>
                {productReviews.length > 0 ? (
                  <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                    {productReviews.map(r => (
                      <div key={r.id} className="p-4 bg-white dark:bg-slate-850 border border-gray-100 dark:border-slate-700/50 rounded-xl space-y-2 shadow-xs">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-gray-900 dark:text-white">{r.userName}</span>
                          <span className="text-gray-400 font-semibold">{r.date}</span>
                        </div>
                        <div className="flex text-amber-400">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} size={12} className={i < r.rating ? "fill-amber-400 text-amber-400" : "text-gray-200 dark:text-slate-700"} />
                          ))}
                        </div>
                        <p className="text-xs text-gray-650 dark:text-slate-300 leading-relaxed font-medium">
                          {r.comment}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-gray-500 dark:text-slate-400 text-center py-6">
                    No reviews for this product yet. Be the first to share your thoughts!
                  </p>
                )}
              </div>

            </div>

          </div>
        </div>

        {/* Recommended Products Carousel */}
        {recommendedList.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold font-outfit text-gray-900 dark:text-white">
              Customers Also Purchased
            </h2>
            <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {recommendedList.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
