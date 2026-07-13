import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useRestaurant } from '../hooks/useRestaurant';
import { useCart } from '../context/CartContext';
import { useLocation } from '../context/LocationContext';
import { useAuth } from '../context/AuthContext';
import { MenuSkeleton } from '../components/skeletons/MenuSkeleton';
import { DishCard } from '../components/menu/DishCard';
import {
  ChevronLeft,
  Star,
  Clock,
  Compass,
  Percent,
  Search,
  X,
  ShoppingBag,
  ArrowRight,
  Info
} from 'lucide-react';

export const RestaurantDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getRestaurantById, getMenuByRestaurantId } = useRestaurant();
  const { cart } = useCart();
  const { selectedLocation } = useLocation();
  const { isAuthenticated, openLoginModal } = useAuth();

  const restaurant = getRestaurantById(id || '');
  const menuSections = getMenuByRestaurantId(id || '');

  // State
  const [isVegOnly, setIsVegOnly] = useState(false);
  const [menuSearchQuery, setMenuSearchQuery] = useState('');
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isPageLoading, setIsPageLoading] = useState(true);

  // References to sections for scroll spy
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    // Initial load simulation
    const timer = setTimeout(() => {
      setIsPageLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [id]);

  // Scroll Spy logic
  useEffect(() => {
    if (isPageLoading || !menuSections) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // Offset for sticky headers
      let currentSection = '';

      for (const section of menuSections) {
        const el = sectionRefs.current[section.title];
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            currentSection = section.title;
            break;
          }
        }
      }

      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isPageLoading, menuSections]);

  if (isPageLoading) {
    return <MenuSkeleton />;
  }

  if (!restaurant || !menuSections) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-xl font-bold text-gray-900">Restaurant not found</h2>
        <p className="text-sm text-gray-500">We couldn't load the menu for this restaurant. It may be closed or offline.</p>
        <Link to="/" className="inline-block bg-brand-red text-white font-bold text-xs px-4 py-2 rounded-lg hover:bg-brand-red/90 transition-colors">
          Back to Home
        </Link>
      </div>
    );
  }

  // Filter Menu Sections based on Veg-Only and Search Query
  const filteredSections = menuSections
    .map((section) => {
      let dishes = section.dishes;

      // Filter Veg
      if (isVegOnly) {
        dishes = dishes.filter((d) => d.isVeg);
      }

      // Filter Search query
      if (menuSearchQuery.trim()) {
        const q = menuSearchQuery.toLowerCase();
        dishes = dishes.filter(
          (d) => d.name.toLowerCase().includes(q) || d.description.toLowerCase().includes(q)
        );
      }

      return {
        ...section,
        dishes,
      };
    })
    .filter((section) => section.dishes.length > 0);

  const totalCartItems = cart?.restaurantId === restaurant.id
    ? cart.items.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  const totalCartPrice = cart?.restaurantId === restaurant.id
    ? cart.items.reduce((sum, item) => sum + item.dish.price * item.quantity, 0)
    : 0;

  const handleSectionClick = (title: string) => {
    setActiveSection(title);
    const el = sectionRefs.current[title];
    if (el) {
      const offset = el.offsetTop - 140; // Offset for sticky bar
      window.scrollTo({
        top: offset,
        behavior: 'smooth',
      });
    }
  };

  const offers = [
    { title: 'Flat ₹120 OFF', subtitle: 'On orders above ₹199', code: 'ZOMPAYNEW', icon: 'Percent' },
    { title: '60% OFF up to ₹120', subtitle: restaurant.offer, code: 'EAT60', icon: 'Percent' },
    { title: 'Flat ₹150 OFF', subtitle: 'On ICICI Debit Cards', code: 'ICICINEW', icon: 'Percent' },
  ];

  return (
    <div className="min-h-screen bg-white pb-32">
      {/* Detail Header / Nav Bar */}
      <header className="sticky top-0 bg-white border-b border-gray-100 z-30 px-4 py-3 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-2">
          <Link to="/" className="p-2 -ml-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-full cursor-pointer">
            <ChevronLeft size={20} />
          </Link>
          <span className="text-xs font-semibold text-gray-400">Home / {selectedLocation.city} / {restaurant.name}</span>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowSearchInput(!showSearchInput)}
            className="p-2 text-gray-600 hover:text-gray-900 rounded-full hover:bg-gray-100 cursor-pointer"
          >
            <Search size={18} />
          </button>
        </div>
      </header>

      {/* Expandable Menu Search Input */}
      {showSearchInput && (
        <div className="bg-gray-50 border-b border-gray-100 px-4 py-3 sticky top-12.5 z-25 flex items-center gap-2">
          <div className="relative flex-1">
            <input
              id="menu-search-input"
              type="text"
              placeholder={`Search in ${restaurant.name}'s menu...`}
              value={menuSearchQuery}
              onChange={(e) => setMenuSearchQuery(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-lg py-2 pl-9 pr-8 text-xs focus:outline-none focus:border-red-500"
              autoFocus
            />
            <Search className="absolute left-3 top-2.5 text-gray-400" size={12} />
            {menuSearchQuery && (
              <button onClick={() => setMenuSearchQuery('')} className="absolute right-3 top-2.5 text-gray-400">
                <X size={12} />
              </button>
            )}
          </div>
          <button
            onClick={() => {
              setMenuSearchQuery('');
              setShowSearchInput(false);
            }}
            className="text-xs font-semibold text-gray-500 hover:text-gray-800"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Main Container */}
      <div className="max-w-3xl mx-auto px-4 mt-4 space-y-6">
        {/* Restaurant Hero Card */}
        <section className="bg-white border border-gray-150 rounded-2xl p-4 md:p-6 shadow-sm space-y-4">
          <div className="flex justify-between items-start gap-4">
            <div className="space-y-1">
              <h1 className="text-xl md:text-2xl font-black text-gray-950 tracking-tight leading-tight">
                {restaurant.name}
              </h1>
              <p className="text-xs text-gray-500 font-medium">{restaurant.categories.join(', ')}</p>
              <p className="text-xs text-gray-400 font-medium">Indiranagar, Bengaluru</p>
            </div>

            {/* Large Rating Widget */}
            <div className="bg-brand-green text-white rounded-xl p-2 text-center shadow-md min-w-[50px]">
              <div className="flex items-center justify-center gap-0.5 text-sm font-black">
                <span>{restaurant.rating}</span>
                <Star size={12} className="fill-white stroke-none" />
              </div>
              <div className="text-[9px] text-green-100 font-semibold border-t border-white/20 mt-1 pt-1">
                {restaurant.reviewCount >= 1000 ? `${(restaurant.reviewCount / 1000).toFixed(1)}k` : restaurant.reviewCount} Reviews
              </div>
            </div>
          </div>

          {/* Delivery Details Block */}
          <div className="flex items-center gap-4 bg-gray-50 rounded-xl p-3 text-xs font-semibold text-gray-700">
            <div className="flex items-center gap-1.5 border-r border-gray-200 pr-4">
              <Clock size={14} className="text-gray-500" />
              <span>{restaurant.deliveryTime}</span>
            </div>
            <div className="flex items-center gap-1.5 border-r border-gray-200 pr-4">
              <Compass size={14} className="text-gray-500" />
              <span>2.4 km | Indiranagar</span>
            </div>
            <div className="flex items-center gap-1.5 text-gray-800">
              <span className="font-bold text-gray-950">₹{restaurant.costForTwo}</span>
              <span className="text-gray-400 font-normal">for two</span>
            </div>
          </div>
        </section>

        {/* Offers Carousel */}
        <section className="space-y-2">
          <h2 className="text-xs font-bold text-gray-400 tracking-wider uppercase">Offers for you</h2>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4">
            {offers.map((offer, idx) => (
              <div
                key={idx}
                className="shrink-0 w-60 border border-dashed border-gray-200 rounded-xl p-3 flex gap-3 items-center bg-gray-50/50 hover:bg-gray-50 cursor-pointer"
              >
                <div className="p-2 bg-brand-red/10 text-brand-red rounded-lg shrink-0">
                  <Percent size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-black text-gray-900 truncate">{offer.title}</p>
                  <p className="text-[10px] text-gray-500 truncate">{offer.subtitle}</p>
                  <p className="text-[9px] bg-gray-100 text-gray-600 font-bold px-1.5 py-0.5 rounded border border-gray-200 mt-1 inline-block">
                    USE CODE: {offer.code}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Controls Row: Veg Only Toggle & Safety info */}
        <section className="flex justify-between items-center bg-gray-50 border border-gray-150 rounded-xl p-3">
          <div className="flex items-center gap-2">
            {/* Custom Veg Only Toggle */}
            <button
              id="veg-only-toggle"
              onClick={() => setIsVegOnly(!isVegOnly)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                isVegOnly ? 'bg-brand-green' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isVegOnly ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span className="text-xs font-bold text-gray-700 select-none">Veg Only</span>
          </div>

          <div className="flex items-center gap-1 text-[10px] text-brand-green font-semibold bg-brand-green/5 border border-brand-green/10 px-2.5 py-1 rounded-full">
            <Info size={11} />
            <span>100% safe & hygienic cooking protocols</span>
          </div>
        </section>

        {/* Sticky Menu Category Bar & Scroll-Spy */}
        <div className="sticky top-[53px] bg-white z-20 py-2.5 border-b border-gray-100 -mx-4 px-4 shadow-2xs">
          <div className="flex gap-3 overflow-x-auto no-scrollbar py-0.5">
            {filteredSections.map((section) => {
              const isSelected = activeSection === section.title;
              return (
                <button
                  key={section.title}
                  id={`menu-section-btn-${section.title.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => handleSectionClick(section.title)}
                  className={`shrink-0 text-xs font-bold px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-rose-50 text-brand-red border border-brand-red'
                      : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-transparent'
                  }`}
                >
                  {section.title} ({section.dishes.length})
                </button>
              );
            })}
          </div>
        </div>

        {/* Dish List by Sections */}
        <section className="space-y-8 pt-4">
          {filteredSections.length === 0 ? (
            <div className="text-center py-12 text-gray-400 text-xs font-semibold space-y-2">
              <p>No dishes match your active search or filters.</p>
              <button
                onClick={() => {
                  setIsVegOnly(false);
                  setMenuSearchQuery('');
                }}
                className="text-brand-red hover:underline"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            filteredSections.map((section) => (
              <div
                key={section.title}
                ref={(el) => {
                  sectionRefs.current[section.title] = el;
                }}
                className="space-y-4"
              >
                <div className="flex items-center gap-2 border-l-4 border-brand-red pl-2.5">
                  <h2 className="text-base font-black text-gray-900 tracking-tight">{section.title}</h2>
                  <span className="text-xs text-gray-400 font-bold">({section.dishes.length})</span>
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 px-4 divide-y divide-gray-150 shadow-2xs">
                  {section.dishes.map((dish) => (
                    <DishCard
                      key={dish.id}
                      dish={dish}
                      restaurantId={restaurant.id}
                      restaurantName={restaurant.name}
                    />
                  ))}
                </div>
              </div>
            ))
          )}
        </section>
      </div>

      {/* Sticky Bottom Green Cart Banner */}
      {totalCartItems > 0 && (
        <div className="fixed bottom-0 inset-x-0 bg-white border-t border-gray-100 p-4 z-40 shadow-2xl animate-slide-up">
          <div className="max-w-3xl mx-auto bg-brand-green hover:bg-brand-green/90 text-white rounded-xl p-3.5 flex justify-between items-center shadow-lg shadow-brand-green/20">
            <div className="flex items-center gap-2.5">
              <div className="bg-white/20 p-1.5 rounded-lg">
                <ShoppingBag size={18} />
              </div>
              <div>
                <p className="text-sm font-black leading-none">{totalCartItems} Items</p>
                <p className="text-[11px] text-green-100 font-semibold mt-1">₹{totalCartPrice} plus taxes & fees</p>
              </div>
            </div>

            <button
              id="view-cart-banner-btn"
              onClick={() => {
                if (!isAuthenticated) {
                  openLoginModal();
                } else {
                  navigate('/checkout');
                }
              }}
              className="bg-white text-brand-green font-extrabold text-xs px-5 py-2.5 rounded-lg active:scale-95 transition-all flex items-center gap-1 shadow-sm cursor-pointer"
            >
              View Cart
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
