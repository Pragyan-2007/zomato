import React from 'react';

export const MenuSkeleton: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-8 animate-pulse">
      {/* Breadcrumb Skeleton */}
      <div className="h-4 bg-gray-200 rounded w-1/4" />

      {/* Hero Header Skeleton */}
      <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex justify-between items-start gap-4">
          <div className="space-y-2 flex-1">
            <div className="h-8 bg-gray-200 rounded w-1/2" />
            <div className="h-4 bg-gray-200 rounded w-1/3" />
          </div>
          <div className="h-10 bg-gray-200 rounded w-14 shrink-0" />
        </div>
        <div className="h-12 bg-gray-100 rounded-xl w-full" />
      </div>

      {/* Offers Carousel Skeleton */}
      <div className="space-y-2">
        <div className="h-5 bg-gray-200 rounded w-1/6" />
        <div className="flex gap-4 overflow-hidden">
          <div className="h-16 bg-gray-150 rounded-xl w-60 shrink-0" />
          <div className="h-16 bg-gray-150 rounded-xl w-60 shrink-0" />
          <div className="h-16 bg-gray-150 rounded-xl w-60 shrink-0" />
        </div>
      </div>

      {/* Filter / Category Selector Sticky bar skeleton */}
      <div className="h-10 bg-gray-100 rounded-lg w-full" />

      {/* Dish Lists */}
      <div className="space-y-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex justify-between items-start gap-4 py-6 border-b border-gray-100">
            <div className="flex-1 space-y-3">
              <div className="h-4 bg-gray-200 rounded w-12" />
              <div className="h-5 bg-gray-200 rounded w-2/3" />
              <div className="h-4 bg-gray-200 rounded w-16" />
              <div className="h-3.5 bg-gray-200 rounded w-5/6" />
            </div>
            <div className="h-28 w-28 bg-gray-200 rounded-xl shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};
