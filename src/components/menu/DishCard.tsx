import React from 'react';
import { Dish } from '../../types';
import { useCart } from '../../context/CartContext';
import { Plus, Minus, Flame } from 'lucide-react';

interface DishCardProps {
  dish: Dish;
  restaurantId: string;
  restaurantName: string;
}

export const DishCard: React.FC<DishCardProps> = ({ dish, restaurantId, restaurantName }) => {
  const { cart, addToCart, updateQuantity } = useCart();

  // Find quantity in cart
  const cartItem = cart?.restaurantId === restaurantId
    ? cart.items.find((item) => item.dish.id === dish.id)
    : null;
  const quantity = cartItem ? cartItem.quantity : 0;

  const handleAdd = () => {
    addToCart(restaurantId, restaurantName, dish);
  };

  const handleIncrement = () => {
    updateQuantity(dish.id, 1);
  };

  const handleDecrement = () => {
    updateQuantity(dish.id, -1);
  };

  return (
    <div id={`dish-card-${dish.id}`} className="flex justify-between items-start gap-4 py-6 border-b border-gray-100 last:border-b-0">
      {/* Left side: Dish details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1.5">
          {/* Veg / Non-Veg Indicator */}
          <div className={`w-4.5 h-4.5 border-2 rounded flex items-center justify-center shrink-0 ${dish.isVeg ? 'border-brand-green' : 'border-brand-red'}`}>
            <div className={`w-2 h-2 rounded-full ${dish.isVeg ? 'bg-brand-green' : 'bg-brand-red'}`} />
          </div>

          {/* Badges */}
          {dish.isBestseller && (
            <span className="text-[10px] bg-amber-50 text-amber-700 font-semibold px-2 py-0.5 rounded-full border border-amber-200">
              Bestseller
            </span>
          )}
          {dish.isMustTry && (
            <span className="text-[10px] bg-red-50 text-brand-red font-semibold px-2 py-0.5 rounded-full border border-red-100">
              Must Try
            </span>
          )}
          {dish.isSpicy && (
            <span className="flex items-center gap-0.5 text-[10px] bg-orange-50 text-orange-600 font-semibold px-2 py-0.5 rounded-full border border-orange-100">
              <Flame size={10} className="fill-orange-600" />
              Spicy
            </span>
          )}
        </div>

        <h3 className="text-base font-semibold text-gray-900 leading-tight mb-1">{dish.name}</h3>
        <p className="text-sm font-semibold text-gray-800 mb-2">₹{dish.price}</p>
        <p className="text-xs text-gray-500 leading-relaxed line-clamp-2 md:line-clamp-none">
          {dish.description}
        </p>
      </div>

      {/* Right side: Image and Add Button */}
      <div className="relative shrink-0 w-28 h-28 md:w-32 md:h-32">
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover rounded-xl border border-gray-150"
          loading="lazy"
        />

        {/* Stateful Add Button / Counter */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 md:w-28 shadow-md">
          {quantity === 0 ? (
            <button
              id={`add-btn-${dish.id}`}
              onClick={handleAdd}
              className="w-full h-9 bg-white border border-gray-200 rounded-lg text-brand-green font-bold text-sm tracking-wide hover:bg-brand-green/5 transition-colors active:scale-95 flex items-center justify-center cursor-pointer"
            >
              ADD
            </button>
          ) : (
            <div className="w-full h-9 bg-white border border-brand-green rounded-lg flex items-center justify-between px-2 text-brand-green font-bold text-sm">
              <button
                id={`dec-btn-${dish.id}`}
                onClick={handleDecrement}
                className="w-7 h-7 flex items-center justify-center hover:bg-brand-green/10 rounded-md transition-colors cursor-pointer"
              >
                <Minus size={14} className="stroke-[3px]" />
              </button>
              <span className="text-gray-900 font-bold select-none">{quantity}</span>
              <button
                id={`inc-btn-${dish.id}`}
                onClick={handleIncrement}
                className="w-7 h-7 flex items-center justify-center hover:bg-brand-green/10 rounded-md transition-colors cursor-pointer"
              >
                <Plus size={14} className="stroke-[3px]" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
