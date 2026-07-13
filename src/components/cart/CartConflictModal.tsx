import React from 'react';
import { useCart } from '../../context/CartContext';
import { AlertTriangle, X } from 'lucide-react';

export const CartConflictModal: React.FC = () => {
  const { cart, conflictItem, resolveConflict } = useCart();

  if (!conflictItem) return null;

  const currentRestaurantName = cart?.restaurantName || 'another restaurant';
  const targetRestaurantName = conflictItem.restaurantName;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => resolveConflict(false)}
      />

      {/* Modal / Bottom Sheet */}
      <div
        id="conflict-modal-content"
        className="relative w-full bg-white rounded-t-2xl sm:rounded-2xl sm:max-w-md p-6 shadow-2xl z-10 animate-slide-up sm:animate-fade-in"
      >
        {/* Close Button */}
        <button
          onClick={() => resolveConflict(false)}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-amber-50 text-amber-600 rounded-full shrink-0">
            <AlertTriangle size={24} />
          </div>
          <h3 className="text-lg font-bold text-gray-900 leading-tight">Replace cart items?</h3>
        </div>

        <p className="text-sm text-gray-600 leading-relaxed mb-6">
          Your cart contains dishes from <span className="font-semibold text-gray-950">[{currentRestaurantName}]</span>.
          Do you want to discard the selection and add dishes from <span className="font-semibold text-gray-950">[{targetRestaurantName}]</span>?
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => resolveConflict(false)}
            className="flex-1 py-3 px-4 border border-gray-300 rounded-xl text-gray-700 font-semibold text-sm hover:bg-gray-50 active:scale-98 transition-all cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={() => resolveConflict(true)}
            className="flex-1 py-3 px-4 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white font-semibold text-sm rounded-xl shadow-lg shadow-emerald-600/20 transition-all cursor-pointer"
          >
            Replace & Add
          </button>
        </div>
      </div>
    </div>
  );
};
