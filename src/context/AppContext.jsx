import React, { createContext, useState, useEffect, useContext } from 'react';

// Initialize context
const AppContext = createContext();

// Pre-populated initial mock data
const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: "Echo SoundWave Pro ANC Headphones",
    description: "Experience premium active noise-canceling audio with 40-hour battery life, high-res audio drivers, and ultra-comfortable memory foam earcups.",
    price: 199.99,
    originalPrice: 249.99,
    category: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=60",
    stock: 15,
    rating: 4.8,
    reviewsCount: 128,
    features: ["Active Noise Cancelling", "40-Hour Battery Life", "Bluetooth 5.2", "Voice Assistant Integration"],
    colors: ["Charcoal Black", "Platinum Silver", "Midnight Blue"],
    sizes: []
  },
  {
    id: 2,
    name: "HyperVibe Pro Smart Watch",
    description: "Stay connected and track your fitness with this sleek smartwatch. Features 24/7 heart rate monitoring, sleep tracking, GPS navigation, and 5 ATM water resistance.",
    price: 149.99,
    originalPrice: 199.99,
    category: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=60",
    stock: 22,
    rating: 4.5,
    reviewsCount: 92,
    features: ["Heart Rate Monitor", "GPS Tracking", "7-Day Battery Life", "Water Resistant 50m"],
    colors: ["Classic Black", "Rose Gold", "Titanium Gray"],
    sizes: ["40mm", "44mm"]
  },
  {
    id: 3,
    name: "OLED UltraSlim 4K Smart TV 55\"",
    description: "Immerse yourself in vivid colors and deep contrasts. Powered by Dolby Vision, HDR10+, and a powerful AI processor for optimized resolution and sound.",
    price: 699.99,
    originalPrice: 899.99,
    category: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=800&auto=format&fit=crop&q=60",
    stock: 8,
    rating: 4.7,
    reviewsCount: 64,
    features: ["4K UHD Resolution", "Dolby Atmos Sound", "Smart TV Dashboard", "120Hz Refresh Rate"],
    colors: ["Metallic Slate"],
    sizes: ["55 inch", "65 inch"]
  },
  {
    id: 4,
    name: "ZenBook Air 13 Ultra-portable Laptop",
    description: "Stunning 13.3-inch laptop designed for professionals on the go. Supercharged by an Intel Core i7 processor, 16GB RAM, and a ultra-fast 512GB SSD.",
    price: 999.99,
    originalPrice: 1199.99,
    category: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1496181130204-7552cc14cbd4?w=800&auto=format&fit=crop&q=60",
    stock: 5,
    rating: 4.9,
    reviewsCount: 45,
    features: ["Intel Core i7 CPU", "16GB LPDDR5 RAM", "512GB NVMe SSD", "1.1kg Ultra Light Weight"],
    colors: ["Pine Grey", "Lilac Mist"],
    sizes: []
  },
  {
    id: 5,
    name: "Classic Urban Denim Jacket",
    description: "A timeless layering piece crafted from premium, heavy-weight cotton denim. Styled with a classic collar, button cuffs, and dual chest pockets.",
    price: 59.99,
    originalPrice: 79.99,
    category: "Fashion",
    imageUrl: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800&auto=format&fit=crop&q=60",
    stock: 35,
    rating: 4.3,
    reviewsCount: 215,
    features: ["100% Organic Cotton Denim", "Reinforced Stitching", "Adjustable Waist Tabs", "Machine Washable"],
    colors: ["Light Wash", "Dark Wash", "Jet Black"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 6,
    name: "Retro Leather Sneakers",
    description: "Vintage-inspired sneakers constructed from full-grain soft leather. Features a cushioned footbed for maximum comfort and a textured rubber cupsole.",
    price: 89.99,
    originalPrice: 109.99,
    category: "Fashion",
    imageUrl: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&auto=format&fit=crop&q=60",
    stock: 28,
    rating: 4.6,
    reviewsCount: 144,
    features: ["Full-Grain Leather Upper", "OrthoLite® Insole", "Vulcanized Rubber Outsole", "Breathable Lining"],
    colors: ["Classic White", "Tan Brown", "Vintage Off-White"],
    sizes: ["8", "9", "10", "11"]
  },
  {
    id: 7,
    name: "Breathable Activewear Gym Set",
    description: "Two-piece performance athletic set featuring high-waisted seamless leggings and a matching stretch sports bra with removable padding.",
    price: 45.99,
    originalPrice: 59.99,
    category: "Fashion",
    imageUrl: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=800&auto=format&fit=crop&q=60",
    stock: 40,
    rating: 4.4,
    reviewsCount: 88,
    features: ["Moisture-Wicking Fabric", "Four-Way Stretch", "Squat-Proof Leggings", "Seamless Knit"],
    colors: ["Sage Green", "Burgundy", "Obsidian"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: 8,
    name: "Premium Silk Summer Dress",
    description: "Elegant, flowing summer maxi dress tailored from luxurious silk-satin blend. Designed with adjustable spaghetti straps and a deep V-neckline.",
    price: 79.99,
    originalPrice: 99.99,
    category: "Fashion",
    imageUrl: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=60",
    stock: 12,
    rating: 4.7,
    reviewsCount: 56,
    features: ["Silk-Satin Blend", "Side Slit Detail", "Elastic Back", "Dry Clean Recommended"],
    colors: ["Emerald Green", "Blush Pink", "Royal Blue"],
    sizes: ["S", "M", "L"]
  },
  {
    id: 9,
    name: "Barista One Espresso Machine",
    description: "Bring the coffeehouse experience home. High-pressure 15-bar Italian pump extracts rich, full-bodied espresso with a built-in adjustable steam wand.",
    price: 249.99,
    originalPrice: 299.99,
    category: "Home & Kitchen",
    imageUrl: "https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?w=800&auto=format&fit=crop&q=60",
    stock: 10,
    rating: 4.8,
    reviewsCount: 310,
    features: ["15-Bar Italian Pump", "Adjustable Steam Wand", "1.8L Removable Water Tank", "Cup Warming Tray"],
    colors: ["Stainless Steel", "Matte Black"],
    sizes: []
  },
  {
    id: 10,
    name: "Minimalist LED Desk Lamp",
    description: "Sleek, eye-friendly LED lamp with touch controls. Adjust between 5 color temperatures and 10 brightness levels to create the perfect work environment.",
    price: 34.99,
    originalPrice: 49.99,
    category: "Home & Kitchen",
    imageUrl: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop&q=60",
    stock: 50,
    rating: 4.5,
    reviewsCount: 177,
    features: ["Flicker-Free LED", "Touch Control Panel", "USB Charging Port", "Multi-Angle Foldable Design"],
    colors: ["Anodized Silver", "Space Gray"],
    sizes: []
  },
  {
    id: 11,
    name: "Non-Stick Ceramic Cookware Set",
    description: "Healthy cooking made easy. 10-piece professional ceramic non-stick cookware set. Free of PFAS, PFOA, lead, and cadmium. Oven safe up to 350°F.",
    price: 129.99,
    originalPrice: 159.99,
    category: "Home & Kitchen",
    imageUrl: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=800&auto=format&fit=crop&q=60",
    stock: 14,
    rating: 4.6,
    reviewsCount: 89,
    features: ["Toxic-Free Ceramic Coating", "Heavy-Gauge Aluminum Core", "Stay-Cool Handles", "Tempered Glass Lids"],
    colors: ["Navy Blue", "Soft Grey", "Cream Cream"],
    sizes: ["10-Piece Set"]
  },
  {
    id: 12,
    name: "The Code Alchemy: Advanced JavaScript",
    description: "Deep dive into JS design patterns, closures, prototypes, asynchronous engines, and performance tuning. Written by senior developers for engineering masters.",
    price: 29.99,
    originalPrice: 39.99,
    category: "Books",
    imageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&auto=format&fit=crop&q=60",
    stock: 60,
    rating: 4.9,
    reviewsCount: 412,
    features: ["Hardcover & Kindle versions", "450 Pages of In-depth Content", "Includes Online Code Sandbox Access", "Updated for ESNext"],
    colors: [],
    sizes: ["Hardcover", "Paperback", "Kindle Edition"]
  },
  {
    id: 13,
    name: "Designs of Tomorrow: UX/UI Principles",
    description: "A comprehensive design handbook illustrating interface layouts, visual psychology, color theories, typography scales, and user testing frameworks.",
    price: 24.99,
    originalPrice: 34.99,
    category: "Books",
    imageUrl: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&auto=format&fit=crop&q=60",
    stock: 45,
    rating: 4.8,
    reviewsCount: 198,
    features: ["Full Color Illustrations", "320 Pages", "Expert UX Case Studies Included", "Interactive Templates Link"],
    colors: [],
    sizes: ["Paperback", "Kindle Edition"]
  },
  {
    id: 14,
    name: "Organic Aloe Glow Skincare Kit",
    description: "A dermatologist-tested skin regimen designed to hydrate, brighten, and refresh. Formulated with 98% pure organic aloe vera extract and botanicals.",
    price: 49.99,
    originalPrice: 69.99,
    category: "Beauty",
    imageUrl: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=800&auto=format&fit=crop&q=60",
    stock: 20,
    rating: 4.7,
    reviewsCount: 320,
    features: ["Cleanser, Toner, & Gel Moisturizer", "100% Vegan & Cruelty-Free", "No Artificial Fragrances", "For All Skin Types"],
    colors: [],
    sizes: ["3-Piece Travel Size", "3-Piece Full Size"]
  },
  {
    id: 15,
    name: "Hydrating Matte Lipstick Set",
    description: "Set of 5 ultra-creamy, highly pigmented matte lipsticks that stay vibrant for 12 hours without drying. Enriched with vitamin E and jojoba oil.",
    price: 19.99,
    originalPrice: 24.99,
    category: "Beauty",
    imageUrl: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&auto=format&fit=crop&q=60",
    stock: 25,
    rating: 4.2,
    reviewsCount: 110,
    features: ["5 Autumnal Nude Shades", "12-Hour Long-Wear", "Smudge-Proof & Transfer-Resistant", "Hydrating Formula"],
    colors: [],
    sizes: []
  }
];

const INITIAL_COUPONS = [
  { code: "AMAZON20", discount: 20, description: "Get 20% off on all items" },
  { code: "FLIPKART10", discount: 10, description: "Get 10% off on your order" },
  { code: "WELCOME50", discount: 50, description: "Flat 50% discount for new users (max $50)" },
  { code: "SUPERDEAL25", discount: 25, description: "Flat 25% discount for selected users" }
];

const INITIAL_USERS = [
  { id: "u1", name: "John Customer", email: "user@example.com", password: "password", role: "customer", joinedAt: "2026-01-15" },
  { id: "u2", name: "Super Admin", email: "admin@example.com", password: "admin", role: "admin", joinedAt: "2025-11-01" }
];

const INITIAL_REVIEWS = [
  { id: "r1", productId: 1, userName: "Alice S.", rating: 5, comment: "Hands down the best headphones I've ever owned! The ANC block out plane engines completely.", date: "2026-05-12" },
  { id: "r2", productId: 1, userName: "David M.", rating: 4, comment: "Audio quality is pristine. Wish the earcups folded in a bit tighter, but still 4 stars.", date: "2026-05-20" },
  { id: "r3", productId: 2, userName: "Elena R.", rating: 5, comment: "I wear it everyday. Heart rate tracking is super accurate compared to chest straps.", date: "2026-06-01" },
  { id: "r4", productId: 9, userName: "Mark T.", rating: 5, comment: "Excellent espresso extractor. Heavy, commercial feel, steam wand heats up milk in seconds.", date: "2026-06-05" }
];

const INITIAL_ORDERS = [
  {
    id: "ORD-92841",
    userId: "u1",
    customerName: "John Customer",
    email: "user@example.com",
    items: [
      {
        product: INITIAL_PRODUCTS[0], // Echo Soundwave
        quantity: 1,
        selectedColor: "Charcoal Black",
        selectedSize: ""
      },
      {
        product: INITIAL_PRODUCTS[5], // Retro Leather Sneakers
        quantity: 1,
        selectedColor: "Tan Brown",
        selectedSize: "10"
      }
    ],
    total: 289.98,
    discountAmount: 0,
    shippingAddress: {
      fullName: "John Customer",
      address: "128 Web Developer Lane",
      city: "San Francisco",
      state: "CA",
      zipCode: "94103",
      country: "USA"
    },
    paymentMethod: "Credit Card",
    status: "Delivered",
    date: "2026-06-02T14:32:00.000Z"
  },
  {
    id: "ORD-18492",
    userId: "u1",
    customerName: "John Customer",
    email: "user@example.com",
    items: [
      {
        product: INITIAL_PRODUCTS[9], // Desk Lamp
        quantity: 2,
        selectedColor: "Space Gray",
        selectedSize: ""
      }
    ],
    total: 59.48, // 34.99 * 2 = 69.98, applied a coupon 15% off? Total = 59.48
    discountAmount: 10.50,
    shippingAddress: {
      fullName: "John Customer",
      address: "128 Web Developer Lane",
      city: "San Francisco",
      state: "CA",
      zipCode: "94103",
      country: "USA"
    },
    paymentMethod: "PayPal",
    status: "Shipped",
    date: "2026-06-14T09:15:00.000Z"
  }
];

export const AppProvider = ({ children }) => {
  // 1. Theme Configuration
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    const body = window.document.body;
    if (theme === 'dark') {
      root.classList.add('dark');
      body.classList.add('dark');
    } else {
      root.classList.remove('dark');
      body.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  // 2. Load lists from LocalStorage or fallback to Mock Data
  const [users, setUsers] = useState(() => {
    const local = localStorage.getItem('users');
    return local ? JSON.parse(local) : INITIAL_USERS;
  });

  const [products, setProducts] = useState(() => {
    const local = localStorage.getItem('products');
    return local ? JSON.parse(local) : INITIAL_PRODUCTS;
  });

  const [coupons, setCoupons] = useState(() => {
    const local = localStorage.getItem('coupons');
    return local ? JSON.parse(local) : INITIAL_COUPONS;
  });

  const [reviews, setReviews] = useState(() => {
    const local = localStorage.getItem('reviews');
    return local ? JSON.parse(local) : INITIAL_REVIEWS;
  });

  const [orders, setOrders] = useState(() => {
    const local = localStorage.getItem('orders');
    return local ? JSON.parse(local) : INITIAL_ORDERS;
  });

  // Sync state to local storage when changed
  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('coupons', JSON.stringify(coupons));
  }, [coupons]);

  useEffect(() => {
    localStorage.setItem('reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  // 3. User Authentication
  const [currentUser, setCurrentUser] = useState(() => {
    const local = localStorage.getItem('currentUser');
    return local ? JSON.parse(local) : null;
  });

  const login = (email, password) => {
    const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (foundUser) {
      setCurrentUser(foundUser);
      localStorage.setItem('currentUser', JSON.stringify(foundUser));
      return { success: true, user: foundUser };
    }
    return { success: false, message: "Invalid email or password" };
  };

  const register = (name, email, password) => {
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, message: "An account with this email already exists" };
    }
    const newUser = {
      id: "u" + (users.length + 1),
      name,
      email,
      password,
      role: "customer",
      joinedAt: new Date().toISOString().split('T')[0]
    };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    return { success: true, user: newUser };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
    setCart([]);
  };

  // 4. Cart State (Linked to user session)
  const [cart, setCart] = useState(() => {
    const local = localStorage.getItem(`cart_${currentUser?.id || 'guest'}`);
    return local ? JSON.parse(local) : [];
  });

  // Keep cart synced per user session
  useEffect(() => {
    localStorage.setItem(`cart_${currentUser?.id || 'guest'}`, JSON.stringify(cart));
  }, [cart, currentUser]);

  const addToCart = (product, quantity = 1, color = "", size = "") => {
    setCart(prev => {
      const existingIndex = prev.findIndex(
        item => item.product.id === product.id && 
                item.selectedColor === color && 
                item.selectedSize === size
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [...prev, { product, quantity, selectedColor: color, selectedSize: size }];
    });
  };

  const removeFromCart = (productId, color = "", size = "") => {
    setCart(prev => prev.filter(
      item => !(item.product.id === productId && item.selectedColor === color && item.selectedSize === size)
    ));
  };

  const updateCartQuantity = (productId, color, size, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId, color, size);
      return;
    }
    setCart(prev => prev.map(item => {
      if (item.product.id === productId && item.selectedColor === color && item.selectedSize === size) {
        return { ...item, quantity };
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);

  // 5. Wishlist State
  const [wishlist, setWishlist] = useState(() => {
    const local = localStorage.getItem(`wishlist_${currentUser?.id || 'guest'}`);
    return local ? JSON.parse(local) : [];
  });

  useEffect(() => {
    localStorage.setItem(`wishlist_${currentUser?.id || 'guest'}`, JSON.stringify(wishlist));
  }, [wishlist, currentUser]);

  const toggleWishlist = (productId) => {
    setWishlist(prev => 
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  // 6. Recently Viewed Products
  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    const local = localStorage.getItem(`recent_${currentUser?.id || 'guest'}`);
    return local ? JSON.parse(local) : [];
  });

  useEffect(() => {
    localStorage.setItem(`recent_${currentUser?.id || 'guest'}`, JSON.stringify(recentlyViewed));
  }, [recentlyViewed, currentUser]);

  const addToRecentlyViewed = (productId) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(id => id !== productId);
      return [productId, ...filtered].slice(0, 5); // Limit to 5
    });
  };

  // 7. Product Reviews
  const addReview = (productId, rating, comment) => {
    const newReview = {
      id: "r" + (reviews.length + 1),
      productId,
      userName: currentUser ? currentUser.name : "Anonymous G.",
      rating: Number(rating),
      comment,
      date: new Date().toISOString().split('T')[0]
    };
    setReviews(prev => [...prev, newReview]);

    // Recalculate average rating for product
    setProducts(prevProducts => prevProducts.map(p => {
      if (p.id === productId) {
        const productReviews = [...reviews.filter(r => r.productId === productId), newReview];
        const avg = productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length;
        return {
          ...p,
          rating: Number(avg.toFixed(1)),
          reviewsCount: productReviews.length
        };
      }
      return p;
    }));
  };

  // 8. Place Order
  const placeOrder = (shippingAddress, paymentMethod, discountAmount = 0) => {
    if (cart.length === 0) return { success: false, message: "Cart is empty" };

    const orderId = "ORD-" + Math.floor(10000 + Math.random() * 90000);
    const cartTotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const finalTotal = Math.max(0, Number((cartTotal - discountAmount).toFixed(2)));

    const newOrder = {
      id: orderId,
      userId: currentUser?.id || "guest",
      customerName: currentUser?.name || "Guest Checkout",
      email: currentUser?.email || "guest@example.com",
      items: [...cart],
      total: finalTotal,
      discountAmount,
      shippingAddress,
      paymentMethod,
      status: "Pending",
      date: new Date().toISOString()
    };

    // Deduct stock levels for items purchased
    setProducts(prevProducts => prevProducts.map(p => {
      const cartItem = cart.find(item => item.product.id === p.id);
      if (cartItem) {
        return {
          ...p,
          stock: Math.max(0, p.stock - cartItem.quantity)
        };
      }
      return p;
    }));

    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    return { success: true, orderId };
  };

  // 9. Admin Product CRUD
  const addProduct = (productData) => {
    const newProduct = {
      ...productData,
      id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
      price: Number(productData.price),
      originalPrice: productData.originalPrice ? Number(productData.originalPrice) : null,
      stock: Number(productData.stock),
      rating: 5.0,
      reviewsCount: 0,
      features: productData.features || [],
      colors: productData.colors || [],
      sizes: productData.sizes || []
    };
    setProducts(prev => [newProduct, ...prev]);
    return newProduct;
  };

  const editProduct = (id, updatedData) => {
    setProducts(prev => prev.map(p => {
      if (p.id === id) {
        return {
          ...p,
          ...updatedData,
          price: Number(updatedData.price),
          originalPrice: updatedData.originalPrice ? Number(updatedData.originalPrice) : null,
          stock: Number(updatedData.stock)
        };
      }
      return p;
    }));
  };

  const deleteProduct = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  // 10. Admin Order Management
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(order => {
      if (order.id === orderId) {
        return { ...order, status: newStatus };
      }
      return order;
    }));
  };

  // 11. Admin User Toggle (promoting/demoting roles)
  const toggleUserRole = (userId) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const newRole = u.role === 'admin' ? 'customer' : 'admin';
        return { ...u, role: newRole };
      }
      return u;
    }));

    // If changing role of current user, update session
    if (currentUser && currentUser.id === userId) {
      const updated = { ...currentUser, role: currentUser.role === 'admin' ? 'customer' : 'admin' };
      setCurrentUser(updated);
      localStorage.setItem('currentUser', JSON.stringify(updated));
    }
  };

  // 12. Coupon Management
  const validateCoupon = (code) => {
    const coupon = coupons.find(c => c.code.toUpperCase() === code.toUpperCase());
    if (coupon) {
      return { valid: true, discountPercent: coupon.discount, coupon };
    }
    return { valid: false, message: "Invalid coupon code" };
  };

  const addCoupon = (couponData) => {
    const newCoupon = {
      code: couponData.code.toUpperCase(),
      discount: Number(couponData.discount),
      description: couponData.description
    };
    if (coupons.some(c => c.code === newCoupon.code)) {
      return { success: false, message: "Coupon already exists" };
    }
    setCoupons(prev => [...prev, newCoupon]);
    return { success: true, coupon: newCoupon };
  };

  const deleteCoupon = (code) => {
    setCoupons(prev => prev.filter(c => c.code !== code));
  };

  // 13. Product Recommendations Engine
  const getRecommendations = (limit = 4, category = "", currentProductId = null) => {
    let list = [...products];
    if (currentProductId) {
      list = list.filter(p => p.id !== currentProductId);
    }

    // Prioritize products in the same category if specified
    if (category) {
      const sameCategory = list.filter(p => p.category === category);
      if (sameCategory.length >= limit) {
        return sameCategory.sort(() => 0.5 - Math.random()).slice(0, limit);
      }
      const diffCategory = list.filter(p => p.category !== category);
      return [...sameCategory, ...diffCategory].slice(0, limit);
    }

    // Default: Sort by rating and random mix
    return list.sort((a, b) => b.rating - a.rating || 0.5 - Math.random()).slice(0, limit);
  };

  // 14. Sales Analytics Aggregator
  const getAnalytics = () => {
    // KPI metrics
    const totalRevenue = orders
      .filter(o => o.status !== 'Cancelled')
      .reduce((sum, o) => sum + o.total, 0);

    const activeOrdersCount = orders
      .filter(o => o.status === 'Pending' || o.status === 'Shipped')
      .length;

    const outOfStockCount = products.filter(p => p.stock === 0).length;

    // Monthly Sales Chart Data (Mocking past months & overlaying with real order history)
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthlySales = [
      { name: "Jan", sales: 4000, orders: 24 },
      { name: "Feb", sales: 3000, orders: 18 },
      { name: "Mar", sales: 5000, orders: 35 },
      { name: "Apr", sales: 2780, orders: 20 },
      { name: "May", sales: 6890, orders: 48 },
      { name: "Jun", sales: 8390, orders: 55 }
    ];

    // Recalculate June/current month based on orders in state
    const currentMonthIndex = new Date().getMonth();
    const currentMonthName = monthNames[currentMonthIndex];
    
    // Sum real orders for current month
    const realCurrentMonthOrders = orders.filter(o => {
      const oDate = new Date(o.date);
      return oDate.getMonth() === currentMonthIndex && oDate.getFullYear() === 2026 && o.status !== 'Cancelled';
    });

    const realSalesSum = realCurrentMonthOrders.reduce((sum, o) => sum + o.total, 0);
    const realOrdersCount = realCurrentMonthOrders.length;

    // Update or add the current month in monthlySales
    const currentMonthData = monthlySales.find(m => m.name === currentMonthName);
    if (currentMonthData) {
      currentMonthData.sales = Number((currentMonthData.sales + realSalesSum).toFixed(2));
      currentMonthData.orders += realOrdersCount;
    } else {
      monthlySales.push({ name: currentMonthName, sales: Number(realSalesSum.toFixed(2)), orders: realOrdersCount });
    }

    // Category distribution
    const categorySales = {};
    orders
      .filter(o => o.status !== 'Cancelled')
      .forEach(o => {
        o.items.forEach(item => {
          const category = item.product.category;
          const amt = item.product.price * item.quantity;
          categorySales[category] = (categorySales[category] || 0) + amt;
        });
      });

    // Make sure all current categories are in the distribution
    const categoriesList = ["Electronics", "Fashion", "Home & Kitchen", "Books", "Beauty"];
    const categorySalesData = categoriesList.map(cat => ({
      name: cat,
      value: Number((categorySales[cat] || (cat === "Electronics" ? 1500 : cat === "Fashion" ? 1200 : cat === "Home & Kitchen" ? 800 : cat === "Books" ? 400 : 250)).toFixed(2))
    }));

    // Payment Methods distribution
    const paymentMethods = { "Credit Card": 0, "PayPal": 0, "Google Pay": 0, "Cash on Delivery": 0 };
    orders
      .filter(o => o.status !== 'Cancelled')
      .forEach(o => {
        paymentMethods[o.paymentMethod] = (paymentMethods[o.paymentMethod] || 0) + o.total;
      });

    const paymentData = Object.keys(paymentMethods).map(key => ({
      name: key,
      value: Number((paymentMethods[key] || (key === "Credit Card" ? 2200 : key === "PayPal" ? 950 : key === "Google Pay" ? 450 : 200)).toFixed(2))
    }));

    return {
      kpis: {
        totalRevenue: Number(totalRevenue.toFixed(2)),
        activeOrders: activeOrdersCount,
        totalCustomers: users.filter(u => u.role === 'customer').length,
        outOfStock: outOfStockCount
      },
      monthlySales,
      categorySales: categorySalesData,
      paymentData
    };
  };

  return (
    <AppContext.Provider value={{
      // Core Settings
      theme,
      toggleTheme,
      
      // Catalog & Configs
      products,
      coupons,
      reviews,
      orders,
      users,
      
      // Authentication
      currentUser,
      login,
      register,
      logout,
      
      // Shopping State
      cart,
      wishlist,
      recentlyViewed,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      toggleWishlist,
      addToRecentlyViewed,
      addReview,
      placeOrder,
      
      // Coupon validation
      validateCoupon,
      
      // Recommendations & Analytics
      getRecommendations,
      getAnalytics,
      
      // Admin Functions
      addProduct,
      editProduct,
      deleteProduct,
      updateOrderStatus,
      toggleUserRole,
      addCoupon,
      deleteCoupon
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
