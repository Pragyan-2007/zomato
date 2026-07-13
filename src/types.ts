export interface Restaurant {
  id: string;
  name: string;
  image: string;
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  costForTwo: number;
  offer: string;
  promoted: boolean;
  pureVeg: boolean;
  categories: string[];
}

export interface Dish {
  id: string;
  name: string;
  price: number;
  description: string;
  isVeg: boolean;
  isBestseller?: boolean;
  isMustTry?: boolean;
  isSpicy?: boolean;
  image: string;
}

export interface MenuSection {
  title: string;
  dishes: Dish[];
}

export interface CartItem {
  dish: Dish;
  quantity: number;
}

export interface Cart {
  restaurantId: string;
  restaurantName: string;
  items: CartItem[];
}

export interface Order {
  id: string;
  restaurantId: string;
  restaurantName: string;
  items: CartItem[];
  itemTotal: number;
  packagingCharges: number;
  deliveryFee: number;
  taxes: number;
  tip: number;
  donation: number;
  grandTotal: number;
  status: 'accepted' | 'preparing' | 'on_the_way' | 'delivered';
  timestamp: string;
  paymentMethod?: string;
  paymentId?: string;
}
