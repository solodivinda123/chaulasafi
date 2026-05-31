export type Role = 'client' | 'vendor' | 'admin' | 'superadmin';

export type AccountType = 'client' | 'vendor' | 'admin' | 'superadmin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  password?: string;
  accountType: AccountType;
  status: 'active' | 'suspended';
  avatar?: string;
}

export type WholesalerType = 'viande' | 'poisson' | 'volaille' | 'produits agricoles';

export interface WholesalerProfile {
  userId: string;
  companyName: string;
  type: WholesalerType;
  revenue: number;
  rating: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  vendorId: string;
  vendorName: string;
  status: 'pending' | 'approved' | 'rejected';
  stock: number;
  salesCount: number;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  userName: string;
  vendorId: string;
  vendorName: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'En cours' | 'Livré' | 'Annulé';
  createdAt: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  createdAt: string;
  read: boolean;
  userId?: string;
}

export interface AdminPermissions {
  manageUsers: boolean;
  manageProducts: boolean;
  manageOrders: boolean;
  manageReports: boolean;
  managePayments: boolean;
  manageVendors: boolean;
}

export interface TombolaReward {
  id: string;
  name: string;
  type: 'free' | 'discount' | 'voucher';
  value: string;
  chance: number;
}

export interface TombolaDraw {
  id: string;
  userName: string;
  rewardName: string;
  date: string;
}
