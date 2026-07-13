import { useState, useMemo } from 'react';
import { RESTAURANTS, MENUS } from '../data/mockData';
import { Restaurant } from '../types';

export type SortOption = 'relevance' | 'rating' | 'delivery_time' | 'cost_low_to_high' | 'cost_high_to_low';

export const useRestaurant = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSort, setSelectedSort] = useState<SortOption>('relevance');
  const [fastDelivery, setFastDelivery] = useState(false);
  const [rating4Plus, setRating4Plus] = useState(false);
  const [pureVeg, setPureVeg] = useState(false);
  const [hasOffers, setHasOffers] = useState(false);
  const [lessThan300, setLessThan300] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const getRestaurantById = (id: string) => {
    return RESTAURANTS.find((r) => r.id === id) || null;
  };

  const getMenuByRestaurantId = (id: string) => {
    return MENUS[id] || null;
  };

  const filteredRestaurants = useMemo(() => {
    let list = [...RESTAURANTS];

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.categories.some((cat) => cat.toLowerCase().includes(q))
      );
    }

    // Category filter from circular category slider
    if (selectedCategory) {
      const catLower = selectedCategory.toLowerCase();
      list = list.filter((r) => {
        // Map common category keywords
        if (catLower === 'biryani') return r.categories.includes('Biryani');
        if (catLower === 'pizza') return r.categories.includes('Pizza');
        if (catLower === 'burger') return r.categories.includes('Burgers');
        if (catLower === 'dosa') return r.categories.includes('South Indian');
        if (catLower === 'cake') return r.categories.includes('Desserts');
        if (catLower === 'rolls') return r.categories.includes('Street Food') || r.categories.includes('North Indian');
        return r.categories.some((c) => c.toLowerCase() === catLower);
      });
    }

    // Filter pills
    if (fastDelivery) {
      // e.g. "15-20 min" -> extract first digit or check if it starts with 1 or 20
      list = list.filter((r) => {
        const match = r.deliveryTime.match(/^(\d+)/);
        if (match) {
          const minTime = parseInt(match[1]);
          return minTime <= 25;
        }
        return false;
      });
    }

    if (rating4Plus) {
      list = list.filter((r) => r.rating >= 4.0);
    }

    if (pureVeg) {
      list = list.filter((r) => r.pureVeg);
    }

    if (hasOffers) {
      // All of our restaurants have offers but we can simulate
      list = list.filter((r) => r.offer && r.offer.length > 0);
    }

    if (lessThan300) {
      list = list.filter((r) => r.costForTwo <= 300);
    }

    // Sorting
    if (selectedSort === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    } else if (selectedSort === 'delivery_time') {
      list.sort((a, b) => {
        const timeA = parseInt(a.deliveryTime.match(/^(\d+)/)?.[1] || '999');
        const timeB = parseInt(b.deliveryTime.match(/^(\d+)/)?.[1] || '999');
        return timeA - timeB;
      });
    } else if (selectedSort === 'cost_low_to_high') {
      list.sort((a, b) => a.costForTwo - b.costForTwo);
    } else if (selectedSort === 'cost_high_to_low') {
      list.sort((a, b) => b.costForTwo - a.costForTwo);
    }

    return list;
  }, [
    searchQuery,
    selectedCategory,
    selectedSort,
    fastDelivery,
    rating4Plus,
    pureVeg,
    hasOffers,
    lessThan300,
  ]);

  const clearFilters = () => {
    setSelectedSort('relevance');
    setFastDelivery(false);
    setRating4Plus(false);
    setPureVeg(false);
    setHasOffers(false);
    setLessThan300(false);
    setSelectedCategory(null);
  };

  return {
    restaurants: RESTAURANTS,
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
    getRestaurantById,
    getMenuByRestaurantId,
  };
};
