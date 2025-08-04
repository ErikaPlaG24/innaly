// Tipos base según la API
export interface User {
  user_id: string;
  role_id: number;
  first_name: string;
  last_name: string;
  email: string;
  username: string;
  phone?: string;
  is_active: boolean;
  created_at: string;
  profile_photo?: string;
}

export interface Guest {
  guest_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  birthdate?: string;
  address?: string;
  created_at: string;
  profile_photo?: string;
}

export interface Room {
  room_id: string;
  room_type_id: number;
  room_number: string;
  floor: number;
  status: 'available' | 'occupied' | 'maintenance' | 'cleaning';
  created_at: string;
  room_type?: RoomType;
}

export interface RoomType {
  room_type_id: number;
  name: string;
  description?: string;
  base_price: number;
  capacity: number;
  amenities?: string;
}

export interface Booking {
  booking_id: string;
  guest_id: string;
  room_id: string;
  source: 'website' | 'reception' | 'mobile';
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'no_show';
  check_in: string;
  check_out: string;
  adults: number;
  children: number;
  special_requests?: string;
  created_at: string;
  updated_at: string;
  guest?: Guest;
  room?: Room;
}

export interface Payment {
  payment_id: string;
  booking_id: string;
  method: 'credit_card' | 'debit_card' | 'paypal' | 'transfer' | 'cash';
  status: 'pending' | 'completed' | 'refunded' | 'failed';
  amount: number;
  details?: string;
  transaction_id?: string;
  processed_at: string;
  booking?: Booking;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface CreateUserRequest {
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  password: string;
  role_id: number;
  is_active?: boolean;
  username: string;
}
