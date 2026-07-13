import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useLocation } from '../context/LocationContext';
import {
  ChevronLeft,
  Phone,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  MapPin,
  CheckCircle2,
  Clock,
  Compass,
  AlertCircle,
  Truck
} from 'lucide-react';

export const Tracking: React.FC = () => {
  const navigate = useNavigate();
  const { activeOrder, updateOrderStatus } = useCart();
  const { selectedLocation } = useLocation();

  const [isSummaryExpanded, setIsSummaryExpanded] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Auto-advance order status for a high-fidelity "live" tracking experience
  useEffect(() => {
    if (!activeOrder) return;

    let timer1: NodeJS.Timeout;
    let timer2: NodeJS.Timeout;
    let timer3: NodeJS.Timeout;

    if (activeOrder.status === 'accepted') {
      timer1 = setTimeout(() => {
        updateOrderStatus('preparing');
        triggerToast('Chef is preparing your delicious meal!');
      }, 7000);
    } else if (activeOrder.status === 'preparing') {
      timer2 = setTimeout(() => {
        updateOrderStatus('on_the_way');
        triggerToast('Rider Ramesh has picked up your food and is on the way!');
      }, 7000);
    } else if (activeOrder.status === 'on_the_way') {
      timer3 = setTimeout(() => {
        updateOrderStatus('delivered');
        triggerToast('Your food has been delivered. Enjoy!');
      }, 10000);
    }

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [activeOrder?.status]);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  if (!activeOrder) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 text-center">
        <div className="w-20 h-20 bg-rose-50 text-brand-red rounded-full flex items-center justify-center mb-4">
          <Truck size={36} />
        </div>
        <h2 className="text-xl font-black text-gray-950 tracking-tight mb-2">No active orders</h2>
        <p className="text-sm text-gray-500 max-w-xs mb-6">You don't have any pending orders to track right now. Let's order some food!</p>
        <Link to="/" className="bg-brand-red hover:bg-brand-red/90 text-white font-extrabold text-sm px-6 py-3 rounded-xl transition-all shadow-lg shadow-red-500/20">
          Browse Restaurants
        </Link>
      </div>
    );
  }

  // Calculate coordinates or scooter progression percentage based on status
  let scooterProgress = 0; // percentage
  if (activeOrder.status === 'accepted') scooterProgress = 10;
  if (activeOrder.status === 'preparing') scooterProgress = 30;
  if (activeOrder.status === 'on_the_way') scooterProgress = 65;
  if (activeOrder.status === 'delivered') scooterProgress = 100;

  const currentStatusText = {
    accepted: 'Order Accepted by Restaurant',
    preparing: 'Your Food is Being Prepared',
    on_the_way: 'Our Rider is On The Way',
    delivered: 'Delivered! Bon Appétit!',
  }[activeOrder.status];

  const currentStatusDesc = {
    accepted: 'Waiting for restaurant confirmation',
    preparing: 'Hygiene and safety standards enforced',
    on_the_way: 'Rider Ramesh Kumar is speed-delivering to you',
    delivered: 'Delivered to Indiranagar, Bengaluru',
  }[activeOrder.status];

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 px-4 py-3 sticky top-0 z-30 flex items-center gap-2 shadow-xs">
        <button
          onClick={() => navigate('/')}
          className="p-2 -ml-2 text-gray-700 hover:text-gray-950 rounded-full cursor-pointer"
        >
          <ChevronLeft size={20} />
        </button>
        <div>
          <h1 className="text-sm font-black text-gray-900 uppercase tracking-wider">Live Order Tracking</h1>
          <p className="text-[10px] text-gray-400 font-bold">ID: {activeOrder.id} • {activeOrder.restaurantName}</p>
        </div>
      </header>

      {/* Floating alert/notification toast */}
      {toastMessage && (
        <div className="fixed top-16 inset-x-4 z-50 animate-fade-in flex justify-center pointer-events-none">
          <div className="bg-gray-950 text-white text-xs font-semibold rounded-xl px-4 py-3 shadow-xl flex items-center gap-2 max-w-sm border border-gray-800">
            <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Top 40% of page: Interactive SVG Map Canvas */}
      <section className="relative w-full h-[35vh] md:h-[45vh] bg-slate-100 overflow-hidden border-b border-gray-200">
        {/* Mock Map Background grid */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />

        {/* Roads illustration */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          {/* Main roads */}
          <path d="M 0 50 Q 200 80 400 60 T 800 120" fill="none" stroke="#e2e8f0" strokeWidth="8" />
          <path d="M 100 0 C 120 150 250 250 300 400" fill="none" stroke="#e2e8f0" strokeWidth="8" />
          <path d="M 0 220 H 1000" fill="none" stroke="#e2e8f0" strokeWidth="8" />

          {/* Dotted Route Line connecting restaurant to client home */}
          {/* Restaurant at 120, 100. Home at 500, 250 */}
          <path
            id="route-delivery-path"
            d="M 120 100 C 220 120 280 200 500 250"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="4"
            strokeDasharray="6,6"
          />

          {/* Active completed route highlight color-coded */}
          <path
            d="M 120 100 C 220 120 280 200 500 250"
            fill="none"
            stroke="#24963F"
            strokeWidth="4"
            strokeDasharray="6,6"
            strokeDashoffset={100 - scooterProgress}
            className="transition-all duration-1000"
            style={{ strokeDashoffset: `${((100 - scooterProgress) / 100) * 450}` }} // Simulated length
          />

          {/* Restaurant Marker */}
          <g transform="translate(120, 100)">
            <circle r="12" fill="#E23744" opacity="0.2" className="animate-ping" />
            <circle r="6" fill="#E23744" />
            <text y="-12" textAnchor="middle" fontSize="10" fontWeight="900" fill="#E23744">RESTAURANT</text>
          </g>

          {/* User Home Marker */}
          <g transform="translate(500, 250)">
            <circle r="12" fill="#3b82f6" opacity="0.2" />
            <circle r="6" fill="#3b82f6" />
            <text y="18" textAnchor="middle" fontSize="10" fontWeight="900" fill="#1e40af">YOUR HOME</text>
          </g>

          {/* Animated Rider Scooter Marker along the curve path */}
          {/* We estimate coordinate points based on scooterProgress */}
          {scooterProgress > 0 && (
            <g
              transform={`translate(${120 + (500 - 120) * (scooterProgress / 100)}, ${
                100 + (250 - 100) * (scooterProgress / 100)
              })`}
              className="transition-all duration-1000"
            >
              <circle r="18" fill="#24963F" opacity="0.15" className="animate-pulse" />
              <circle r="12" fill="#24963F" />
              {/* Truck Icon replacement representing scooter */}
              <path
                d="M-5 -3 L0 -3 L2 0 L5 0 L5 3 L4 3 C4 4 3 4 3 3 L-2 3 C-2 4 -3 4 -3 3 L-5 3 Z"
                fill="white"
                transform="scale(1.3) translate(-1, -1)"
              />
            </g>
          )}
        </svg>

        {/* Floating live badge overlay */}
        <div className="absolute bottom-4 left-4 bg-white px-3 py-1.5 rounded-full shadow-lg border border-gray-100 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-brand-green animate-ping" />
          <span className="text-[10px] font-black text-gray-800 tracking-wider uppercase">GPS Tracking Active</span>
        </div>
      </section>

      {/* Main Status & Details Body Container */}
      <div className="max-w-xl mx-auto px-4 mt-4 space-y-4">
        {/* Dynamic Status card */}
        <section className="bg-white rounded-2xl border border-gray-150 p-5 shadow-xs space-y-4">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <h2 className="text-lg font-black text-gray-950 leading-tight tracking-tight">
                {currentStatusText}
              </h2>
              <p className="text-xs text-gray-500 font-semibold">{currentStatusDesc}</p>
            </div>
            <div className="bg-gray-100 p-2.5 rounded-xl text-center shrink-0">
              <Clock size={18} className="text-brand-red mx-auto mb-1" />
              <p className="text-[9px] text-gray-400 font-bold uppercase leading-none">Estimate</p>
              <p className="text-xs font-black text-gray-800 mt-0.5">
                {activeOrder.status === 'delivered' ? 'Arrived!' : '25 mins'}
              </p>
            </div>
          </div>

          {/* Dynamic Progress Dots Timeline */}
          <div className="relative pt-2 pb-1">
            {/* Timeline connectors */}
            <div className="absolute top-[18px] left-3 right-3 h-1 bg-gray-100 -z-10" />
            <div
              className="absolute top-[18px] left-3 h-1 bg-brand-green -z-10 transition-all duration-1000"
              style={{
                width:
                  activeOrder.status === 'accepted'
                    ? '0%'
                    : activeOrder.status === 'preparing'
                    ? '33%'
                    : activeOrder.status === 'on_the_way'
                    ? '66%'
                    : '100%',
              }}
            />

            {/* Timeline nodes */}
            <div className="flex justify-between text-center">
              {(
                [
                  { id: 'accepted', num: '1', label: 'Accepted' },
                  { id: 'preparing', num: '2', label: 'Preparing' },
                  { id: 'on_the_way', num: '3', label: 'On Way' },
                  { id: 'delivered', num: '4', label: 'Delivered' },
                ] as const
              ).map((node, index) => {
                const statuses = ['accepted', 'preparing', 'on_the_way', 'delivered'];
                const currentIdx = statuses.indexOf(activeOrder.status);
                const nodeIdx = index;

                const isCompleted = nodeIdx < currentIdx;
                const isActive = nodeIdx === currentIdx;

                return (
                  <div key={node.id} className="flex flex-col items-center shrink-0 w-16">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black border transition-all ${
                        isCompleted
                          ? 'bg-brand-green border-brand-green text-white'
                          : isActive
                          ? 'bg-brand-green/5 border-brand-green text-brand-green scale-110 shadow-md animate-pulse font-extrabold'
                          : 'bg-white border-gray-200 text-gray-400 font-bold'
                      }`}
                    >
                      {isCompleted ? '✓' : node.num}
                    </div>
                    <span
                      className={`text-[9px] font-bold mt-1.5 transition-colors ${
                        isActive ? 'text-brand-green font-extrabold' : 'text-gray-400'
                      }`}
                    >
                      {node.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Rider / Delivery Partner Card */}
        <section className="bg-white rounded-2xl border border-gray-150 p-4 shadow-xs flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Rider photo */}
            <div className="w-12 h-12 rounded-full overflow-hidden border border-gray-150 shrink-0 bg-gray-50">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&q=80"
                alt="Rider Portrait"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-[9px] text-brand-green font-black uppercase tracking-wider">Your Delivery Hero</p>
              <h3 className="text-sm font-black text-gray-900 leading-tight mt-0.5">Ramesh Kumar</h3>
              <div className="flex items-center gap-1 text-[11px] text-gray-500 font-bold mt-1">
                <span className="bg-amber-50 text-amber-600 px-1.5 py-0.5 rounded text-[10px]">★ 4.9</span>
                <span>• Speed Expert</span>
              </div>
            </div>
          </div>

          {/* Quick Actions buttons */}
          <div className="flex gap-2">
            <button
              id="rider-call-btn"
              onClick={() => triggerToast('Calling Ramesh Kumar (+91 98765 43210)...')}
              className="p-3 bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 rounded-xl active:scale-90 transition-all cursor-pointer shadow-xs"
            >
              <Phone size={16} />
            </button>
            <button
              id="rider-msg-btn"
              onClick={() => triggerToast('Opening live message chat with Ramesh Kumar...')}
              className="p-3 bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 rounded-xl active:scale-90 transition-all cursor-pointer shadow-xs"
            >
              <MessageSquare size={16} />
            </button>
          </div>
        </section>

        {/* Collapsible Order Summary Accordion */}
        <section className="bg-white rounded-2xl border border-gray-150 overflow-hidden shadow-xs">
          <button
            id="tracking-summary-accordion-btn"
            onClick={() => setIsSummaryExpanded(!isSummaryExpanded)}
            className="w-full p-4 flex justify-between items-center bg-white hover:bg-gray-50/50 cursor-pointer"
          >
            <div className="text-left">
              <h3 className="text-xs font-black text-gray-400 tracking-wider uppercase">Order Details Summary</h3>
              <p className="text-xs font-bold text-gray-800 mt-1">
                {activeOrder.items.reduce((sum, i) => sum + i.quantity, 0)} Items from {activeOrder.restaurantName}
              </p>
            </div>
            {isSummaryExpanded ? <ChevronUp size={18} className="text-gray-500" /> : <ChevronDown size={18} className="text-gray-500" />}
          </button>

          {/* Expanded panel summary */}
          {isSummaryExpanded && (
            <div className="px-4 pb-4 pt-1 border-t border-gray-100 text-xs font-semibold space-y-4 animate-fade-in text-gray-600 bg-gray-50/30">
              {/* Dishes list */}
              <div className="divide-y divide-gray-100">
                {activeOrder.items.map((item) => (
                  <div key={item.dish.id} className="flex justify-between items-center py-2">
                    <span className="text-gray-800">
                      {item.quantity}x <span className="font-bold">{item.dish.name}</span>
                    </span>
                    <span className="text-gray-950 font-black">₹{item.dish.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              {/* Receipt Breakdowns */}
              <div className="pt-2 border-t border-dashed border-gray-200 space-y-1.5 text-[11px]">
                <div className="flex justify-between">
                  <span>Item Total</span>
                  <span>₹{activeOrder.itemTotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Fees, Packaging & Taxes</span>
                  <span>₹{activeOrder.packagingCharges + activeOrder.deliveryFee + activeOrder.taxes}</span>
                </div>
                {activeOrder.tip > 0 && (
                  <div className="flex justify-between">
                    <span>Rider Tip</span>
                    <span>₹{activeOrder.tip}</span>
                  </div>
                )}
                {activeOrder.donation > 0 && (
                  <div className="flex justify-between">
                    <span>NGO Donation</span>
                    <span>₹{activeOrder.donation}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-gray-200 flex justify-between items-center text-xs font-black text-gray-950">
                  <span>Total Paid (Grand Total)</span>
                  <span className="text-sm text-brand-red">₹{activeOrder.grandTotal}</span>
                </div>
              </div>

              {/* Address detail */}
              <div className="pt-2 border-t border-dashed border-gray-200 text-[11px] space-y-1">
                <p className="text-gray-400 font-black uppercase tracking-wide">Delivery Address</p>
                <div className="flex items-start gap-1 text-gray-700 leading-relaxed font-semibold mt-1">
                  <MapPin size={12} className="text-rose-500 mt-0.5 shrink-0" />
                  <span>Sunset Heights, Flat 402, {selectedLocation.area}, {selectedLocation.city} - 560038</span>
                </div>
              </div>

              {/* Razorpay Transaction Details */}
              {activeOrder.paymentMethod === 'razorpay' && (
                <div className="pt-2 border-t border-dashed border-gray-200 text-[11px] space-y-1.5 bg-rose-50/50 p-2.5 rounded-xl border border-rose-100/50">
                  <p className="text-brand-red font-black uppercase tracking-wide flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                    Razorpay Secured Transaction
                  </p>
                  <div className="grid grid-cols-2 gap-1.5 text-[10px] text-gray-500 font-bold mt-1 font-mono">
                    <div>
                      <span className="text-gray-400 block uppercase text-[8px] tracking-wider font-sans">Payment ID</span>
                      <span className="text-gray-800 break-all">{activeOrder.paymentId}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block uppercase text-[8px] tracking-wider font-sans">Gateway Status</span>
                      <span className="text-emerald-600 font-extrabold uppercase">SUCCESS / PAID</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
