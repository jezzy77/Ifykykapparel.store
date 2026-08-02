export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'tops' | 'bottoms' | 'accessories' | 'outerwear';
  description: string;
  images: string[];
  sizes: string[];
  material: string;
  details: string[];
  features: string[];
  rating: number;
  reviewsCount: number;
  isNew?: boolean;
  isTrending?: boolean;
  inventoryCount: number;
  gender?: 'men' | 'women' | 'unisex';
  tags?: string[];
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  quantity: number;
}

export interface VIPSubscriber {
  id: string;
  name: string;
  email: string;
  phone?: string;
  instagramHandle?: string;
  stylePreference: 'minimalist' | 'loud' | 'techwear' | 'vintage' | 'any';
  message?: string;
  joinedAt: string;
  status: 'VIP' | 'Interested' | 'Collaborator' | 'Pending';
  notifiedCount: number;
}

export interface Order {
  id: string;
  items: {
    productId: string;
    productName: string;
    size: string;
    quantity: number;
    price: number;
  }[];
  total: number;
  customerName: string;
  email: string;
  address: string;
  city: string;
  country: string;
  postalCode: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  createdAt: string;
}
