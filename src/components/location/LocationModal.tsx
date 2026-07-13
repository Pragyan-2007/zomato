import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search, MapPin, Building, ChevronRight } from 'lucide-react';
import { useLocation, POPULAR_CITIES } from '../../context/LocationContext';

export const LocationModal: React.FC = () => {
  const {
    showLocationModal,
    setShowLocationModal,
    selectLocation,
    selectedLocation,
  } = useLocation();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCityName, setActiveCityName] = useState<string>(selectedLocation.city);

  const activeCity = useMemo(() => {
    return POPULAR_CITIES.find((c) => c.name === activeCityName) || POPULAR_CITIES[0];
  }, [activeCityName]);

  const allFilteredLocations = useMemo(() => {
    if (!searchQuery) return [];
    const query = searchQuery.toLowerCase();
    const matches: { area: string; city: string }[] = [];

    POPULAR_CITIES.forEach((city) => {
      city.areas.forEach((area) => {
        if (
          area.toLowerCase().includes(query) ||
          city.name.toLowerCase().includes(query)
        ) {
          matches.push({ area, city: city.name });
        }
      });
    });

    return matches;
  }, [searchQuery]);

  if (!showLocationModal) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowLocationModal(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        />

        {/* Modal content container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="relative bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl border border-gray-100 z-50 p-6 flex flex-col max-h-[90vh]"
        >
          {/* Close button */}
          <button
            onClick={() => setShowLocationModal(false)}
            className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-700 cursor-pointer"
          >
            <X size={20} />
          </button>

          {/* Heading */}
          <div className="mb-4">
            <h2 className="text-xl font-black text-gray-950 tracking-tight flex items-center gap-2">
              <MapPin size={22} className="text-brand-red" />
              Select location
            </h2>
            <p className="text-xs text-gray-500 font-medium mt-0.5">
              Choose your city and neighborhood to see delicious restaurants nearby
            </p>
          </div>

          {/* Search bar */}
          <div className="relative flex items-center mb-5 shrink-0">
            <Search size={18} className="absolute left-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search for your city, area or street..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs pl-12 pr-10 py-3 bg-gray-50/50 hover:bg-gray-50 border border-gray-150 focus:border-brand-red focus:bg-white rounded-2xl outline-none transition-all text-gray-850 font-semibold"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 p-1 text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {searchQuery ? (
            /* Search results */
            <div className="flex-1 overflow-y-auto pr-1 space-y-1 max-h-[350px]">
              <p className="text-[10px] font-black uppercase text-gray-400 tracking-wider mb-2">
                Search Results ({allFilteredLocations.length})
              </p>
              {allFilteredLocations.length > 0 ? (
                allFilteredLocations.map((loc, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      selectLocation(loc.area, loc.city);
                      setSearchQuery('');
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-gray-50 active:bg-gray-100 rounded-xl flex items-center justify-between group transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-rose-50 text-brand-red rounded-lg group-hover:bg-brand-red group-hover:text-white transition-colors">
                        <MapPin size={16} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-gray-900 group-hover:text-brand-red transition-colors">
                          {loc.area}
                        </p>
                        <p className="text-[10px] text-gray-400 font-semibold">{loc.city}</p>
                      </div>
                    </div>
                    <ChevronRight size={14} className="text-gray-400 group-hover:translate-x-1 transition-transform" />
                  </button>
                ))
              ) : (
                <div className="text-center py-8 text-gray-400 font-semibold text-xs">
                  No matching locations found
                </div>
              )}
            </div>
          ) : (
            /* City & Area selector */
            <div className="flex flex-col md:flex-row gap-5 flex-1 min-h-[300px] max-h-[400px]">
              {/* Left Column: Popular Cities */}
              <div className="w-full md:w-2/5 border-r border-gray-100 pr-1 overflow-y-auto">
                <p className="text-[10px] font-black uppercase text-gray-400 tracking-wider mb-2">
                  Popular Cities
                </p>
                <div className="space-y-1">
                  {POPULAR_CITIES.map((city) => {
                    const isSelected = activeCityName === city.name;
                    return (
                      <button
                        key={city.name}
                        onClick={() => setActiveCityName(city.name)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                          isSelected
                            ? 'bg-rose-50 text-brand-red font-black'
                            : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <Building size={14} />
                          {city.name}
                        </span>
                        {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-brand-red" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Areas for Selected City */}
              <div className="w-full md:w-3/5 overflow-y-auto pl-1">
                <p className="text-[10px] font-black uppercase text-gray-400 tracking-wider mb-2 flex justify-between items-center">
                  <span>Areas in {activeCityName}</span>
                  <span className="text-[9px] text-gray-400 lowercase font-medium">Select a locality</span>
                </p>
                <div className="space-y-1">
                  {activeCity.areas.map((area) => {
                    const isSelected =
                      selectedLocation.area === area && selectedLocation.city === activeCityName;
                    return (
                      <button
                        key={area}
                        onClick={() => selectLocation(area, activeCityName)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-between group cursor-pointer ${
                          isSelected
                            ? 'bg-green-50 text-brand-green font-black border border-brand-green/20'
                            : 'text-gray-700 hover:bg-gray-50 hover:text-brand-red'
                        }`}
                      >
                        <span className="flex items-center gap-2 truncate">
                          <MapPin size={14} className={isSelected ? 'text-brand-green' : 'text-gray-400 group-hover:text-brand-red'} />
                          <span className="truncate">{area}</span>
                        </span>
                        <ChevronRight
                          size={12}
                          className={`text-gray-400 group-hover:translate-x-0.5 transition-transform ${
                            isSelected ? 'text-brand-green' : ''
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Current location banner */}
          <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-brand-green animate-pulse" />
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase leading-none">Currently Selected</p>
                <p className="text-xs font-black text-gray-800 mt-1">
                  {selectedLocation.area}, {selectedLocation.city}
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                // Auto detect (mocked using a prompt or random popular locality)
                const randomCity = POPULAR_CITIES[Math.floor(Math.random() * POPULAR_CITIES.length)];
                const randomArea = randomCity.areas[Math.floor(Math.random() * randomCity.areas.length)];
                selectLocation(randomArea, randomCity.name);
              }}
              className="text-[11px] font-bold text-brand-red hover:underline cursor-pointer flex items-center gap-1 bg-rose-50 px-3 py-1.5 rounded-lg border border-rose-100 hover:bg-rose-100/50 transition-colors"
            >
              <MapPin size={12} />
              Detect Current Location
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
