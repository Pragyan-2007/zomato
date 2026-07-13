import React from 'react';

export const RestaurantSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-2 animate-pulse">
      {/* 16:9 Image placeholder */}
      <div className="aspect-[16/9] w-full bg-gray-200 rounded-xl" />

      {/* Title & rating placeholder */}
      <div className="p-2 mt-2 space-y-3">
        <div className="flex justify-between items-center gap-4">
          <div className="h-5 bg-gray-200 rounded w-2/3" />
          <div className="h-5 bg-gray-200 rounded w-10 shrink-0" />
        </div>

        {/* Categories placeholder */}
        <div className="flex justify-between items-center">
          <div className="h-3.5 bg-gray-200 rounded w-1/2" />
          <div className="h-3.5 bg-gray-200 rounded w-16" />
        </div>

        {/* Divider and delivery line placeholder */}
        <div className="pt-2 border-t border-dashed border-gray-100 flex justify-between items-center">
          <div className="h-4 bg-gray-200 rounded w-16" />
          <div className="h-3 bg-gray-200 rounded w-20" />
        </div>
      </div>
    </div>
  );
};
