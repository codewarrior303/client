export type UserRole = 'Customer' | 'Owner' | 'Admin';

export interface User {
  _id: string;
  name: string;
  email: string;
  photo: string;
  role: UserRole;
  phone?: string;
  address?: string;
  provider?: 'credentials' | 'google';
  createdAt: string;
}

export type EquipmentCategory =
  | 'Construction Equipment'
  | 'Photography Equipment'
  | 'Vehicles & Transportation'
  | 'Agriculture Equipment'
  | 'Electronics'
  | 'Event Equipment';

export type RentalType = 'Daily' | 'Weekly' | 'Monthly';
export type EquipmentStatus = 'Pending' | 'Approved' | 'Rejected';

export interface Equipment {
  _id: string;
  name: string;
  description: string;
  category: EquipmentCategory;
  location: string;
  rentalPrice: number;
  rentalType: RentalType;
  availableQuantity: number;
  condition: string;
  brand: string;
  model: string;
  image: string;
  terms: string;
  status: EquipmentStatus;
  ownerId: string;
  ownerName: string;
  ownerEmail: string;
  ownerPhoto?: string;
  isFavorite?: boolean;
  createdAt: string;
}

export interface Booking {
  _id: string;
  equipmentId: string;
  equipmentName: string;
  equipmentImage: string;
  rentalType: RentalType;
  unitPrice: number;
  customerId: string;
  customerName: string;
  customerEmail: string;
  ownerId: string;
  ownerName: string;
  ownerEmail: string;
  startDate: string;
  endDate: string;
  quantity: number;
  contactNumber: string;
  deliveryAddress: string;
  additionalNotes?: string;
  totalAmount: number;
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  bookingStatus: 'Pending' | 'Confirmed' | 'Active' | 'Completed' | 'Cancelled';
  createdAt: string;
}

export interface FavoriteItem {
  _id: string;
  equipmentId: string;
  equipment: Equipment;
  createdAt: string;
}

export interface AdminAnalytics {
  totalUsers: number;
  totalEquipment: number;
  totalBookings: number;
  pendingApprovals: number;
  completedRentals: number;
  totalRevenue: number;
  monthlyStats: { month: string; bookings: number; revenue: number }[];
}

export interface OwnerAnalytics {
  totalListedEquipment: number;
  totalBookings: number;
  completedRentals: number;
  totalEarnings: number;
  monthlyEarnings: { month: string; earnings: number; rentals: number }[];
}
