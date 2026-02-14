export type User = {
  id: string;
  name: string;
  email: string;
  role: 'Woman' | 'Partner' | 'Doctor';
  consentList?: string[];
};

export type Cycle = {
  userId: string;
  lastPeriod: Date;
  cycleLength: number;
  symptoms: string[];
  mood: string[];
  nextPeriod?: Date;
};

export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  stock: number;
  description: string;
  imageHint: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type Order = {
  userId: string;
  items: CartItem[];
  status: 'pending' | 'shipped' | 'delivered';
  date: Date;
};
