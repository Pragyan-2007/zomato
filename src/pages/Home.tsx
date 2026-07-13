import React, { useState, useEffect } from 'react';
import { useRestaurant, SortOption } from '../hooks/useRestaurant';
import { RestaurantCard } from '../components/restaurant/RestaurantCard';
import { RestaurantSkeleton } from '../components/skeletons/RestaurantSkeleton';
import { CATEGORIES_LIST, BRANDS_LIST, COLLECTIONS_LIST } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useLocation } from '../context/LocationContext';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Search,
  ChevronDown,
  User,
  ShoppingBag,
  SlidersHorizontal,
  X,
  Sparkles,
  Award,
  Flame,
  ArrowRight
} from 'lucide-react';

export const Home: React.FC = () => {
  const { user, isAuthenticated, openLoginModal, openSignupModal, logout } = useAuth();
  const { selectedLocation, setShowLocationModal } = useLocation();

  const {
    filteredRestaurants,
    searchQuery,
    setSearchQuery,
    selectedSort,
    setSelectedSort,
    fastDelivery,
    setFastDelivery,
    rating4Plus,
    setRating4Plus,
    pureVeg,
    setPureVeg,
    hasOffers,
    setHasOffers,
    lessThan300,
    setLessThan300,
    selectedCategory,
    setSelectedCategory,
    clearFilters,
  } = useRestaurant();

  const { cart } = useCart();

  // Mode state: 'delivery' | 'dining'
  const [mode, setMode] = useState<'delivery' | 'dining'>('delivery');

  // Loading state simulation
  const [isLoading, setIsLoading] = useState(true);

  // Sorting popup state
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  // Infinite scroll simulation state
  const [visibleCount, setVisibleCount] = useState(6);
  const [isFetchingMore, setIsFetchingMore] = useState(false);

  useEffect(() => {
    // Initial skeleton simulation
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Simulate loading when filters change
  const handleFilterToggle = (action: React.Dispatch<React.SetStateAction<boolean>> | (() => void)) => {
    setIsLoading(true);
    if (action === clearFilters) {
      clearFilters();
    } else {
      (action as React.Dispatch<React.SetStateAction<boolean>>)((prev) => !prev);
    }
    setTimeout(() => {
      setIsLoading(false);
    }, 600);
  };

  const handleCategoryClick = (categoryName: string) => {
    setIsLoading(true);
    if (selectedCategory === categoryName) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(categoryName);
    }
    setTimeout(() => {
      setIsLoading(false);
    }, 600);
  };

  // Infinite scroll simulator when scroll hits bottom
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100 &&
        !isFetchingMore &&
        visibleCount < filteredRestaurants.length
      ) {
        setIsFetchingMore(true);
        setTimeout(() => {
          setVisibleCount((prev) => Math.min(prev + 3, filteredRestaurants.length));
          setIsFetchingMore(false);
        }, 800);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isFetchingMore, visibleCount, filteredRestaurants.length]);

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Top Bar / Brand Header */}
      <header className="border-b border-gray-100 bg-white sticky top-0 z-30 shadow-xs">
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-col gap-3">
          {/* Main row: Location, Logo/Profile */}
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link to="/" className="text-2xl font-black italic tracking-tighter text-brand-red">
              zomato
            </Link>

            {/* Location Selector */}
            <div
              onClick={() => setShowLocationModal(true)}
              className="flex items-center gap-1 bg-gray-50 border border-gray-150 rounded-xl px-3 py-1.5 text-xs text-gray-700 max-w-[180px] md:max-w-xs truncate cursor-pointer hover:bg-gray-100 shrink-0"
            >
              <MapPin size={14} className="text-brand-red" />
              <span className="font-semibold truncate">{selectedLocation.area}, {selectedLocation.city}</span>
              <ChevronDown size={12} className="text-gray-400" />
            </div>

            {/* Profile Avatar & Cart Trigger */}
            <div className="flex items-center gap-3">
              {cart && cart.items.length > 0 && (
                <Link
                  id="cart-floating-badge"
                  to={`/restaurant/${cart.restaurantId}`}
                  className="relative p-2 bg-rose-50 text-brand-red hover:bg-rose-100 rounded-full transition-colors cursor-pointer"
                >
                  <ShoppingBag size={18} />
                  <span className="absolute -top-1 -right-1 bg-brand-red text-white text-[10px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center border border-white">
                    {cart.items.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                </Link>
              )}

              {isAuthenticated ? (
                <div className="flex items-center gap-2">
                  <div className="text-right hidden sm:block">
                    <p className="text-[11px] font-black text-gray-900 leading-tight">Hi, {user?.name}</p>
                    <button
                      onClick={logout}
                      className="text-[9px] text-gray-400 hover:text-brand-red font-bold transition-colors cursor-pointer"
                    >
                      Logout
                    </button>
                  </div>
                  <div
                    onClick={logout}
                    title="Logout"
                    className="w-8 h-8 rounded-full bg-rose-50 text-brand-red flex items-center justify-center border border-rose-100 text-xs font-black cursor-pointer hover:bg-rose-100 transition-colors"
                  >
                    {user?.name.charAt(0).toUpperCase()}
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={openLoginModal}
                    className="text-xs font-bold text-gray-600 hover:text-gray-900 px-2 py-1.5 cursor-pointer"
                  >
                    Log in
                  </button>
                  <button
                    onClick={openSignupModal}
                    className="text-xs font-extrabold bg-brand-red hover:bg-brand-red/90 text-white px-3 py-1.5 rounded-lg active:scale-95 transition-all cursor-pointer"
                  >
                    Sign up
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Search bar row */}
          <div className="relative">
            <input
              id="search-restaurants-input"
              type="text"
              placeholder="Search for restaurants, cuisines or dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 text-sm placeholder-gray-400 focus:outline-none focus:border-gray-300 focus:bg-white transition-all text-gray-800"
            />
            <Search className="absolute left-3 top-3 text-gray-400" size={16} />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 p-0.5 rounded-full"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Sticky pill switcher for Delivery / Dining Out */}
      <div className="max-w-5xl mx-auto px-4 mt-4">
        <div className="bg-gray-100 p-1.5 rounded-2xl flex gap-1 shadow-inner max-w-sm">
          <button
            onClick={() => setMode('delivery')}
            className={`flex-1 py-2 px-3 text-xs md:text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              mode === 'delivery'
                ? 'bg-white text-brand-red shadow-sm'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            <ShoppingBag size={16} />
            Delivery
          </button>
          <button
            id="toggle-dining-btn"
            onClick={() => setMode('dining')}
            className={`flex-1 py-2 px-3 text-xs md:text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              mode === 'dining'
                ? 'bg-white text-brand-red shadow-sm'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            <MapPin size={16} />
            Dining Out
          </button>
        </div>
      </div>

      {mode === 'dining' ? (
        /* Dining Out Coming Soon screen */
        <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-6">
          <div className="w-24 h-24 bg-rose-50 text-brand-red rounded-full flex items-center justify-center mx-auto shadow-md">
            <Sparkles size={48} className="animate-pulse" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-black text-gray-900 tracking-tight">Dining Out coming soon!</h2>
            <p className="text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
              We are curating the finest premium tables, exclusive menus, and live reservation slots for your next elegant evening. Stay tuned!
            </p>
          </div>
          <button
            onClick={() => setMode('delivery')}
            className="inline-flex items-center gap-2 bg-brand-red text-white font-bold text-sm px-6 py-3 rounded-xl hover:bg-red-600 transition-colors cursor-pointer shadow-lg shadow-red-500/20"
          >
            Explore Delivery Instead
            <ArrowRight size={16} />
          </button>
        </div>
      ) : (
        /* Delivery Page Content */
        <div className="max-w-5xl mx-auto px-4 mt-6 space-y-8">
          {/* Curated Collections Section */}
          <section className="space-y-3">
            <div className="flex justify-between items-end">
              <div>
                <h2 className="text-xl font-extrabold text-gray-950 tracking-tight">Collections</h2>
                <p className="text-xs text-gray-500">Explore curated lists of top premium spots in your city</p>
              </div>
            </div>
            {/* Horizontal list of collections */}
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 pt-1 -mx-4 px-4">
              {COLLECTIONS_LIST.map((col) => (
                <div
                  key={col.id}
                  className="relative shrink-0 w-64 h-40 rounded-xl overflow-hidden group shadow cursor-pointer"
                >
                  <img
                    src={col.image}
                    alt={col.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-3">
                    <h3 className="text-white text-sm font-bold tracking-wide">{col.title}</h3>
                    <p className="text-[10px] text-gray-200 flex items-center gap-1 font-medium">
                      {col.subtitle}
                      <ArrowRight size={10} />
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* "What's on your mind?" horizontal circle category links */}
          <section className="space-y-3">
            <h2 className="text-lg font-extrabold text-gray-950 tracking-tight">What's on your mind?</h2>
            <div className="flex gap-5 overflow-x-auto no-scrollbar pb-3 pt-1 -mx-4 px-4">
              {CATEGORIES_LIST.map((cat) => {
                const isSelected = selectedCategory === cat.name;
                return (
                  <button
                    key={cat.name}
                    onClick={() => handleCategoryClick(cat.name)}
                    className="flex flex-col items-center gap-1.5 shrink-0 select-none group cursor-pointer"
                  >
                    <div
                      className={`w-18 h-18 rounded-full overflow-hidden border-2 transition-all p-0.5 ${
                        isSelected
                          ? 'border-brand-red scale-105 shadow-md shadow-red-100'
                          : 'border-transparent group-hover:border-gray-200'
                      }`}
                    >
                      <img
                        src={cat.icon}
                        alt={cat.name}
                        className="w-full h-full object-cover rounded-full"
                      />
                    </div>
                    <span
                      className={`text-xs transition-colors font-semibold ${
                        isSelected ? 'text-brand-red font-bold' : 'text-gray-700'
                      }`}
                    >
                      {cat.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Top Brands for you */}
          <section className="space-y-3">
            <h2 className="text-lg font-extrabold text-gray-950 tracking-tight">Top Brands for you</h2>
            <div className="flex gap-5 overflow-x-auto no-scrollbar pb-2 pt-1 -mx-4 px-4">
              {BRANDS_LIST.map((brand) => (
                <div
                  key={brand.name}
                  onClick={() => setSearchQuery(brand.name)}
                  className="flex flex-col items-center gap-1.5 shrink-0 cursor-pointer group"
                >
                  <div className="w-16 h-16 rounded-full overflow-hidden border border-gray-100 flex items-center justify-center p-0.5 shadow-xs bg-white group-hover:border-gray-300">
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <span className="text-xs font-semibold text-gray-800 text-center">{brand.name}</span>
                  <span className="text-[9px] bg-rose-50 text-brand-red font-bold px-1.5 py-0.5 rounded-full border border-rose-100 shrink-0">
                    {brand.offer}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Filters Row - Sticky */}
          <div className="sticky top-14 bg-white py-3 z-20 border-b border-gray-150 -mx-4 px-4">
            <div className="flex gap-2.5 overflow-x-auto no-scrollbar py-0.5">
              {/* Sort pill */}
              <div className="relative shrink-0">
                <button
                  id="sort-by-pill-btn"
                  onClick={() => setShowSortDropdown(!showSortDropdown)}
                  className={`flex items-center gap-1 text-xs font-semibold px-3 py-1.5 border rounded-lg cursor-pointer ${
                    selectedSort !== 'relevance'
                      ? 'border-brand-red bg-rose-50 text-brand-red'
                      : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <SlidersHorizontal size={12} />
                  <span>
                    {selectedSort === 'relevance' && 'Sort by'}
                    {selectedSort === 'rating' && 'Rating: High to Low'}
                    {selectedSort === 'delivery_time' && 'Fastest Delivery'}
                    {selectedSort === 'cost_low_to_high' && 'Price: Low to High'}
                    {selectedSort === 'cost_high_to_low' && 'Price: High to Low'}
                  </span>
                  <ChevronDown size={12} />
                </button>

                {/* Sort Dropdown Popup */}
                {showSortDropdown && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowSortDropdown(false)} />
                    <div className="absolute left-0 mt-1.5 w-48 bg-white border border-gray-150 rounded-xl shadow-xl z-50 py-1.5 animate-fade-in text-xs font-semibold">
                      {(
                        [
                          { value: 'relevance', label: 'Relevance' },
                          { value: 'rating', label: 'Rating: 4.0+ High to Low' },
                          { value: 'delivery_time', label: 'Fastest Delivery' },
                          { value: 'cost_low_to_high', label: 'Cost: Low to High' },
                          { value: 'cost_high_to_low', label: 'Cost: High to Low' },
                        ] as { value: SortOption; label: string }[]
                      ).map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => {
                            setSelectedSort(opt.value);
                            setShowSortDropdown(false);
                          }}
                          className={`w-full text-left px-4 py-2 hover:bg-gray-50 cursor-pointer ${
                            selectedSort === opt.value ? 'text-brand-red bg-rose-50/50' : 'text-gray-700'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Fast Delivery Pill */}
              <button
                id="filter-delivery-btn"
                onClick={() => handleFilterToggle(setFastDelivery)}
                className={`shrink-0 text-xs font-semibold px-3 py-1.5 border rounded-lg cursor-pointer transition-all ${
                  fastDelivery
                    ? 'border-brand-red bg-rose-50 text-brand-red'
                    : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                Fast Delivery
              </button>

              {/* Rating 4.0+ Pill */}
              <button
                id="filter-rating-btn"
                onClick={() => handleFilterToggle(setRating4Plus)}
                className={`shrink-0 text-xs font-semibold px-3 py-1.5 border rounded-lg cursor-pointer transition-all ${
                  rating4Plus
                    ? 'border-brand-red bg-rose-50 text-brand-red'
                    : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                Rating 4.0+
              </button>

              {/* Pure Veg Pill */}
              <button
                id="filter-veg-btn"
                onClick={() => handleFilterToggle(setPureVeg)}
                className={`shrink-0 text-xs font-semibold px-3 py-1.5 border rounded-lg cursor-pointer transition-all ${
                  pureVeg
                    ? 'border-brand-green bg-brand-green/5 text-brand-green font-bold shadow-xs'
                    : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                Pure Veg
              </button>

              {/* Offers Pill */}
              <button
                id="filter-offers-btn"
                onClick={() => handleFilterToggle(setHasOffers)}
                className={`shrink-0 text-xs font-semibold px-3 py-1.5 border rounded-lg cursor-pointer transition-all ${
                  hasOffers
                    ? 'border-brand-red bg-rose-50 text-brand-red'
                    : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                Offers
              </button>

              {/* Less than 300 Pill */}
              <button
                id="filter-price-btn"
                onClick={() => handleFilterToggle(setLessThan300)}
                className={`shrink-0 text-xs font-semibold px-3 py-1.5 border rounded-lg cursor-pointer transition-all ${
                  lessThan300
                    ? 'border-brand-red bg-rose-50 text-brand-red'
                    : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                Less than ₹300
              </button>

              {/* Clear filters trigger */}
              {(fastDelivery || rating4Plus || pureVeg || hasOffers || lessThan300 || selectedCategory) && (
                <button
                  onClick={() => handleFilterToggle(clearFilters)}
                  className="shrink-0 text-xs font-bold text-brand-red px-2 py-1.5 hover:bg-rose-50 rounded-lg transition-all cursor-pointer flex items-center gap-1"
                >
                  Clear All
                  <X size={12} />
                </button>
              )}
            </div>
          </div>

          {/* Main Feed Header */}
          <div className="pt-2">
            <h2 className="text-xl font-black text-gray-950 tracking-tight">
              {selectedCategory ? `${selectedCategory} options` : 'Order Food Online'}
            </h2>
            <p className="text-xs text-gray-500 font-medium">
              {filteredRestaurants.length} Restaurants matching your filters near you
            </p>
          </div>

          {/* Feed Content */}
          {isLoading ? (
            /* Shimmer Skeleton states */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <RestaurantSkeleton key={i} />
              ))}
            </div>
          ) : filteredRestaurants.length === 0 ? (
            /* Empty state */
            <div className="text-center py-16 space-y-4">
              <p className="text-gray-400 font-medium">No restaurants found matching those filters.</p>
              <button
                onClick={clearFilters}
                className="bg-brand-red text-white font-bold text-xs px-4 py-2 rounded-lg hover:bg-brand-red/90 transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            /* Restaurant List */
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRestaurants.slice(0, visibleCount).map((r) => (
                  <RestaurantCard key={r.id} restaurant={r} />
                ))}
              </div>

              {/* Infinite Scroll Indicator */}
              {visibleCount < filteredRestaurants.length && (
                <div className="flex justify-center py-8">
                  <div className="animate-pulse space-y-2 text-center text-xs text-gray-400 font-bold">
                    <p>Scrolling down automatically loads more yummy spots...</p>
                    <div className="flex justify-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-red-400 animate-bounce" />
                      <div className="w-2 h-2 rounded-full bg-red-400 animate-bounce delay-100" />
                      <div className="w-2 h-2 rounded-full bg-red-400 animate-bounce delay-200" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
