import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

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

// API base URL - ajusta según tu configuración
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8001';

export const innalyCoreApi = createApi({
  reducerPath: 'innalyCoreApi',
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_BASE_URL}/api`,
    prepareHeaders: (headers, { getState }) => {
      // Añadir token de autorización si existe
      const token = (getState() as any).auth?.token;
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['User', 'Guest', 'Room', 'RoomType', 'Booking', 'Payment', 'Role', 'RoomImages', 'UserProfilePhoto', 'GuestProfilePhoto'],
  endpoints: (builder) => ({
    // Auth endpoints
    login: builder.mutation<any, LoginRequest>({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),

    // Users endpoints
    getAllUsers: builder.query<User[], void>({
      query: () => '/user/',
      providesTags: ['User'],
    }),
    getUserById: builder.query<User, string>({
      query: (id) => `/user/${id}`,
      providesTags: ['User'],
    }),
    createUser: builder.mutation<User, CreateUserRequest>({
      query: (newUser) => ({
        url: '/user/',
        method: 'POST',
        body: newUser,
      }),
      invalidatesTags: ['User'],
    }),
    updateUser: builder.mutation<User, { id: string; user: Partial<CreateUserRequest> }>({
      query: ({ id, user }) => ({
        url: `/user/${id}`,
        method: 'PUT',
        body: user,
      }),
      invalidatesTags: ['User'],
    }),
    deleteUser: builder.mutation<void, string>({
      query: (id) => ({
        url: `/user/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['User'],
    }),

    // Guests endpoints
    getAllGuests: builder.query<Guest[], void>({
      query: () => '/guest/',
      providesTags: ['Guest'],
    }),
    getGuestById: builder.query<Guest, string>({
      query: (id) => `/guest/${id}`,
      providesTags: ['Guest'],
    }),
    updateGuest: builder.mutation<Guest, { id: string; guest: Partial<Guest> }>({
      query: ({ id, guest }) => ({
        url: `/guest/${id}`,
        method: 'PUT',
        body: guest,
      }),
      invalidatesTags: ['Guest'],
    }),
    createGuest: builder.mutation<Guest, Partial<Guest>>({
      query: (newGuest) => ({
        url: '/guest/',
        method: 'POST',
        body: newGuest,
      }),
      invalidatesTags: ['Guest'],
    }),

    // Rooms endpoints
    getAllRooms: builder.query<Room[], void>({
      query: () => '/room/',
      providesTags: ['Room'],
    }),
    getRoomById: builder.query<Room, string>({
      query: (id) => `/room/${id}`,
      providesTags: ['Room'],
    }),
    updateRoom: builder.mutation<Room, { id: string; room: Partial<Room> }>({
      query: ({ id, room }) => ({
        url: `/room/${id}`,
        method: 'PUT',
        body: room,
      }),
      invalidatesTags: ['Room'],
    }),

    // Room Types endpoints
    getAllRoomTypes: builder.query<RoomType[], void>({
      query: () => '/roomtype/',
      providesTags: ['RoomType'],
    }),

    // Bookings endpoints
    getAllBookings: builder.query<Booking[], void>({
      query: () => '/bookings/',
      providesTags: ['Booking'],
    }),
    getBookingById: builder.query<Booking, string>({
      query: (id) => `/bookings/${id}`,
      providesTags: ['Booking'],
    }),
    createBooking: builder.mutation<Booking, Partial<Booking>>({
      query: (newBooking) => ({
        url: '/bookings/',
        method: 'POST',
        body: newBooking,
      }),
      invalidatesTags: ['Booking'],
    }),
    updateBooking: builder.mutation<Booking, { id: string; booking: Partial<Booking> }>({
      query: ({ id, booking }) => ({
        url: `/bookings/${id}`,
        method: 'PUT',
        body: booking,
      }),
      invalidatesTags: ['Booking'],
    }),
    cancelBooking: builder.mutation<void, string>({
      query: (id) => ({
        url: `/bookings/${id}/cancel`,
        method: 'PATCH',
      }),
      invalidatesTags: ['Booking'],
    }),

    // Payments endpoints
    getAllPayments: builder.query<Payment[], void>({
      query: () => '/payment/',
      providesTags: ['Payment'],
    }),
    getPaymentsByBooking: builder.query<Payment[], string>({
      query: (bookingId) => `/payment/booking/${bookingId}`,
      providesTags: ['Payment'],
    }),
    createPayment: builder.mutation<Payment, Partial<Payment>>({
      query: (newPayment) => ({
        url: '/payment/',
        method: 'POST',
        body: newPayment,
      }),
      invalidatesTags: ['Payment'],
    }),

    // Room Images endpoints
    getRoomImages: builder.query<any[], string>({
      query: (roomId) => `/filestorage/room-photos/${roomId}`,
      providesTags: ['RoomImages'],
    }),
    uploadRoomImage: builder.mutation<any, { roomId: string; file: File }>({
      query: ({ roomId, file }) => {
        const formData = new FormData();
        formData.append('file', file);
        return {
          url: `/filestorage/room-photos/${roomId}`,
          method: 'POST',
          body: formData,
        };
      },
      invalidatesTags: ['RoomImages'],
    }),
    uploadMultipleRoomImages: builder.mutation<any, { roomId: string; files: File[] }>({
      query: ({ roomId, files }) => {
        const formData = new FormData();
        files.forEach(file => formData.append('files', file));
        return {
          url: `/filestorage/room-photos-multi/${roomId}`,
          method: 'POST',
          body: formData,
        };
      },
      invalidatesTags: ['RoomImages'],
    }),
    deleteRoomImage: builder.mutation<any, { roomId: string; fileId: string }>({
      query: ({ roomId, fileId }) => ({
        url: `/filestorage/room-photos/${roomId}/${fileId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['RoomImages'],
    }),
    deleteAllRoomImages: builder.mutation<any, string>({
      query: (roomId) => ({
        url: `/filestorage/room-photos/${roomId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['RoomImages'],
    }),

    // Profile photo endpoints para Users
    getUserProfilePhoto: builder.query<any, string>({
      query: (userId) => `/filestorage/profile-photo/${userId}`,
      providesTags: ['UserProfilePhoto'],
    }),
    updateUserProfilePhoto: builder.mutation<any, { userId: string; file: File }>({
      query: ({ userId, file }) => {
        const formData = new FormData();
        formData.append('file', file);
        return {
          url: `/filestorage/profile-photo/${userId}`,
          method: 'POST',
          body: formData,
        };
      },
      invalidatesTags: ['UserProfilePhoto'],
    }),
    deleteUserProfilePhoto: builder.mutation<any, string>({
      query: (userId) => ({
        url: `/filestorage/profile-photo/${userId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['UserProfilePhoto'],
    }),

    // Profile photo endpoints para Guests
    getGuestProfilePhoto: builder.query<any, string>({
      query: (guestId) => `/filestorage/guest-profile-photo/${guestId}`,
      providesTags: ['GuestProfilePhoto'],
    }),
    updateGuestProfilePhoto: builder.mutation<any, { guestId: string; file: File }>({
      query: ({ guestId, file }) => {
        const formData = new FormData();
        formData.append('file', file);
        return {
          url: `/filestorage/guest-profile-photo/${guestId}`,
          method: 'POST',
          body: formData,
        };
      },
      invalidatesTags: ['GuestProfilePhoto'],
    }),
    deleteGuestProfilePhoto: builder.mutation<any, string>({
      query: (guestId) => ({
        url: `/filestorage/guest-profile-photo/${guestId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['GuestProfilePhoto'],
    }),
  }),
});

// Export hooks for usage in functional components
export const {
  useLoginMutation,
  useGetAllUsersQuery,
  useGetUserByIdQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
  useGetAllGuestsQuery,
  useGetGuestByIdQuery,
  useUpdateGuestMutation,
  useCreateGuestMutation,
  useGetAllRoomsQuery,
  useGetRoomByIdQuery,
  useUpdateRoomMutation,
  useGetAllRoomTypesQuery,
  useGetAllBookingsQuery,
  useGetBookingByIdQuery,
  useCreateBookingMutation,
  useUpdateBookingMutation,
  useCancelBookingMutation,
  useGetAllPaymentsQuery,
  useGetPaymentsByBookingQuery,
  useCreatePaymentMutation,
  useGetRoomImagesQuery,
  useUploadRoomImageMutation,
  useUploadMultipleRoomImagesMutation,
  useDeleteRoomImageMutation,
  useDeleteAllRoomImagesMutation,
  useGetUserProfilePhotoQuery,
  useUpdateUserProfilePhotoMutation,
  useDeleteUserProfilePhotoMutation,
  useGetGuestProfilePhotoQuery,
  useUpdateGuestProfilePhotoMutation,
  useDeleteGuestProfilePhotoMutation,
} = innalyCoreApi;
