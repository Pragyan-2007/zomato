import React from 'react';
import { Link } from 'react-router-dom';
import { Restaurant } from '../../types';
import { Star } from 'lucide-react';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant }) => {
  // Determine rating badge color: Green for 4.0+, yellow otherwise
  const isHighRating = restaurant.rating >= 4.0;

  return (
    <Link
      id={`restaurant-card-${restaurant.id}`}
      to={`/restaurant/${restaurant.id}`}
      className="block group bg-white rounded-2xl overflow-hidden card-shadow hover:shadow-xl transition-all duration-300 border border-gray-150 p-3"
    >
      {/* 16:9 Image Wrapper with Overlay */}
      <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-gray-100">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Promoted Badge */}
        {restaurant.promoted && (
          <span className="absolute top-2.5 left-2.5 text-[10px] bg-black/60 text-white font-medium px-2 py-0.5 rounded backdrop-blur-[2px] tracking-wide">
            PROMOTED
          </span>
        )}

        {/* Pure Veg Indicator */}
        {restaurant.pureVeg && (
          <span className="absolute top-2.5 right-2.5 text-[10px] bg-brand-green text-white font-semibold px-2 py-0.5 rounded shadow">
            PURE VEG
          </span>
        )}

        {/* Dark gradient overlay with bright blue/white offer text */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent pt-8 pb-2 px-3">
          <p className="text-white text-sm font-bold tracking-wide">
            {restaurant.offer}
          </p>
        </div>
      </div>

      {/* Details Container */}
      <div className="p-2 mt-2">
        <div className="flex justify-between items-start gap-2 mb-1">
          <h3 className="text-base font-bold text-gray-950 group-hover:text-brand-red transition-colors truncate">
            {restaurant.name}
          </h3>

          {/* Rating Badge */}
          <div
            className={`flex items-center gap-0.5 text-white text-xs font-bold px-1.5 py-0.5 rounded-md shrink-0 ${
              isHighRating ? 'bg-brand-green' : 'bg-brand-yellow'
            }`}
          >
            <span>{restaurant.rating}</span>
            <Star size={10} className="fill-white stroke-none" />
          </div>
        </div>

        {/* Categories & Price */}
        <div className="flex justify-between items-center text-xs text-gray-500 font-medium">
          <p className="truncate max-w-[65%]">
            {restaurant.categories.join(', ')}
          </p>
          <p className="shrink-0 text-gray-750">₹{restaurant.costForTwo} for two</p>
        </div>

        {/* Delivery Time Line */}
        <div className="mt-2 pt-2 border-t border-dashed border-gray-150 flex justify-between items-center text-[11px] text-gray-400 font-medium">
          <span className="bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded">
            {restaurant.deliveryTime}
          </span>
          <span>{restaurant.reviewCount.toLocaleString()}+ reviews</span>
        </div>
      </div>
    </Link>
  );
};
