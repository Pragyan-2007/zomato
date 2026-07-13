import React, { createContext, useContext, useState, useEffect } from 'react';

export interface LocationInfo {
  area: string;
  city: string;
}

export const POPULAR_CITIES = [
  {
    name: 'Bengaluru',
    areas: ['Indiranagar', 'Koramangala', 'HSR Layout', 'Jayanagar', 'Whitefield', 'Marathahalli', 'Malleshwaram']
  },
  {
    name: 'Mumbai',
    areas: ['Bandra', 'Andheri West', 'Colaba', 'Juhu', 'Powai', 'Worli', 'Lower Parel']
  },
  {
    name: 'Delhi NCR',
    areas: ['Connaught Place', 'Saket', 'Gurugram Sector 45', 'Noida Sector 62', 'Karol Bagh', 'Dwarka', 'Vasant Kunj']
  },
  {
    name: 'Hyderabad',
    areas: ['Gachibowli', 'Jubilee Hills', 'Banjara Hills', 'Madhapur', 'Begumpet', 'Kondapur', 'Secunderabad']
  },
  {
    name: 'Pune',
    areas: ['Koregaon Park', 'Kothrud', 'Viman Nagar', 'Hinjewadi', 'Baner', 'Kalyani Nagar', 'Camp']
  }
];

interface LocationContextType {
  selectedLocation: LocationInfo;
  showLocationModal: boolean;
  setShowLocationModal: (show: boolean) => void;
  selectLocation: (area: string, city: string) => void;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export const LocationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedLocation, setSelectedLocation] = useState<LocationInfo>(() => {
    const saved = localStorage.getItem('zomato_clone_location');
    return saved ? JSON.parse(saved) : { area: 'Indiranagar', city: 'Bengaluru' };
  });

  const [showLocationModal, setShowLocationModal] = useState(false);

  useEffect(() => {
    localStorage.setItem('zomato_clone_location', JSON.stringify(selectedLocation));
  }, [selectedLocation]);

  const selectLocation = (area: string, city: string) => {
    setSelectedLocation({ area, city });
    setShowLocationModal(false);
  };

  return (
    <LocationContext.Provider
      value={{
        selectedLocation,
        showLocationModal,
        setShowLocationModal,
        selectLocation,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
};
