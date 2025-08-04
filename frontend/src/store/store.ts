import { configureStore } from '@reduxjs/toolkit';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import authSlice from './slices/authSlice';

// API simple para evitar errores de importación
export const innalyCoreApi = createApi({
  reducerPath: 'innalyCoreApi',
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8001/api',
    prepareHeaders: (headers, { extra, endpoint }) => {
      // Solo establecer Content-Type para endpoints que no sean de subida de archivos
      const isFileUpload = endpoint === 'uploadRoomImage';
      if (!isFileUpload) {
        headers.set('Content-Type', 'application/json');
      }
      return headers;
    },
  }),
  tagTypes: ['User', 'Room', 'Booking', 'Payment', 'Guest', 'RoomType', 'Role', 'Report', 'RoomImages', 'UserProfilePhoto', 'GuestProfilePhoto'],
  endpoints: (builder) => ({
    // Auth endpoints
    login: builder.mutation<any, { email: string; password: string }>({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),
    getGuestByEmail: builder.query<any, string>({
      query: (email) => `/guest/email/${email}`,
      providesTags: ['Guest'],
    }),
    
    // Users
    getAllUsers: builder.query<any[], void>({
      query: () => '/user/',
      providesTags: ['User'],
    }),
    getUserById: builder.query<any, string>({
      query: (id) => `/user/${id}`,
      providesTags: ['User'],
    }),
    createUser: builder.mutation<any, any>({
      query: (newUser) => ({
        url: '/user/',
        method: 'POST',
        body: newUser,
      }),
      invalidatesTags: ['User'],
    }),
    updateUser: builder.mutation<any, { id: string; user: any }>({
      query: ({ id, user }) => ({
        url: `/user/${id}`,
        method: 'PUT',
        body: user,
      }),
      invalidatesTags: ['User'],
    }),
    deleteUser: builder.mutation<any, string>({
      query: (id) => ({
        url: `/user/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['User'],
    }),
    setUserActiveStatus: builder.mutation<any, { id: string; isActive: boolean }>({
      query: ({ id, isActive }) => ({
        url: `/user/${id}/active`,
        method: 'PATCH',
        body: isActive,
      }),
      invalidatesTags: ['User'],
    }),
    
    // Rooms
    getAllRooms: builder.query<{ rooms: any[] }, void>({
      query: () => '/room/',
      providesTags: ['Room'],
    }),
    updateRoom: builder.mutation<any, { id: string; room: any }>({
      query: ({ id, room }) => ({
        url: `/room/${id}`,
        method: 'PUT',
        body: room,
      }),
      invalidatesTags: ['Room'],
    }),
    
    // Room Types
    getAllRoomTypes: builder.query<{ room_types: any[] }, void>({
      query: () => '/roomtype/',
      providesTags: ['RoomType'],
    }),
    
    // Bookings
    getAllBookings: builder.query<{ bookings: any[] }, void>({
      query: () => '/bookings/',
      providesTags: ['Booking'],
    }),
    getBookingById: builder.query<any, string>({
      query: (id) => `/bookings/${id}`,
      providesTags: ['Booking'],
    }),
    createBooking: builder.mutation<any, any>({
      query: (newBooking) => ({
        url: '/bookings/',
        method: 'POST',
        body: newBooking,
      }),
      invalidatesTags: ['Booking'],
    }),
    updateBooking: builder.mutation<any, { id: string; booking: any }>({
      query: ({ id, booking }) => ({
        url: `/bookings/${id}`,
        method: 'PUT',
        body: booking,
      }),
      invalidatesTags: ['Booking'],
    }),
    cancelBooking: builder.mutation<any, string>({
      query: (id) => ({
        url: `/bookings/${id}/cancel`,
        method: 'PATCH',
      }),
      invalidatesTags: ['Booking'],
    }),
    deleteBooking: builder.mutation<any, string>({
      query: (id) => ({
        url: `/bookings/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Booking'],
    }),
    
    // Rooms CRUD
    createRoom: builder.mutation<any, any>({
      query: (newRoom) => ({
        url: '/room/',
        method: 'POST',
        body: newRoom,
      }),
      invalidatesTags: ['Room'],
    }),
    getRoomById: builder.query<any, string>({
      query: (id) => `/room/${id}`,
      providesTags: ['Room'],
    }),
    deleteRoom: builder.mutation<any, string>({
      query: (id) => ({
        url: `/room/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Room'],
    }),
    
    // Room Types CRUD
    createRoomType: builder.mutation<any, any>({
      query: (newRoomType) => ({
        url: '/roomtype/',
        method: 'POST',
        body: newRoomType,
      }),
      invalidatesTags: ['RoomType'],
    }),
    updateRoomType: builder.mutation<any, { id: number; roomType: any }>({
      query: ({ id, roomType }) => ({
        url: `/roomtype/${id}`,
        method: 'PUT',
        body: roomType,
      }),
      invalidatesTags: ['RoomType'],
    }),
    getRoomTypeById: builder.query<any, string>({
      query: (id) => `/roomtype/${id}`,
      providesTags: ['RoomType'],
    }),
    deleteRoomType: builder.mutation<any, number>({
      query: (id) => ({
        url: `/roomtype/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['RoomType'],
    }),
    
    // Guests CRUD  
    createGuest: builder.mutation<any, any>({
      query: (newGuest) => ({
        url: '/guest/',
        method: 'POST',
        body: newGuest,
      }),
      invalidatesTags: ['Guest'],
    }),
    updateGuest: builder.mutation<any, { id: string; guest: any }>({
      query: ({ id, guest }) => ({
        url: `/guest/${id}`,
        method: 'PUT',
        body: guest,
      }),
      invalidatesTags: ['Guest'],
    }),
    deleteGuest: builder.mutation<any, string>({
      query: (id) => ({
        url: `/guest/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Guest'],
    }),
    
    // Guests
    getAllGuests: builder.query<{ guests: any[] }, void>({
      query: () => '/guest/',
      providesTags: ['Guest'],
    }),
    
    // Payments
    getAllPayments: builder.query<any[], void>({
      query: () => '/payment/',
      providesTags: ['Payment'],
    }),
    getPaymentsByBooking: builder.query<any[], string>({
      query: (bookingId) => `/payment/booking/${bookingId}`,
      providesTags: ['Payment'],
    }),
    createPayment: builder.mutation<any, any>({
      query: (newPayment) => ({
        url: '/payment/',
        method: 'POST',
        body: newPayment,
      }),
      invalidatesTags: ['Payment'],
    }),
    updatePayment: builder.mutation<any, { id: string; payment: any }>({
      query: ({ id, payment }) => ({
        url: `/payment/update/${id}`,
        method: 'PUT',
        body: payment,
      }),
      invalidatesTags: ['Payment'],
    }),
    deletePayment: builder.mutation<any, string>({
      query: (id) => ({
        url: `/payment/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Payment'],
    }),
    
    // Roles CRUD
    getAllRoles: builder.query<{ roles: any[] }, void>({
      query: () => '/role/',
      providesTags: ['Role'],
    }),
    getRoleById: builder.query<any, number>({
      query: (roleId) => `/role/${roleId}`,
      providesTags: ['Role'],
    }),
    createRole: builder.mutation<any, { role_name: string }>({
      query: (roleData) => ({
        url: '/role/',
        method: 'POST',
        body: roleData,
      }),
      invalidatesTags: ['Role', 'User'],
    }),
    updateRole: builder.mutation<any, { roleId: number; role_name?: string }>({
      query: ({ roleId, ...roleData }) => ({
        url: `/role/${roleId}`,
        method: 'PUT',
        body: roleData,
      }),
      invalidatesTags: ['Role', 'User'],
    }),
    deleteRole: builder.mutation<any, number>({
      query: (roleId) => ({
        url: `/role/${roleId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Role', 'User'],
    }),
    
    // Reports
    getOccupancyReport: builder.query<any, { startDate: string; endDate: string }>({
      query: ({ startDate, endDate }) => `/reports/occupancy?start_date=${startDate}&end_date=${endDate}`,
      providesTags: ['Report'],
    }),
    getRevenueReport: builder.query<any, { startDate: string; endDate: string }>({
      query: ({ startDate, endDate }) => `/reports/revenue?start_date=${startDate}&end_date=${endDate}`,
      providesTags: ['Report'],
    }),
    getBookingsReport: builder.query<any, { startDate: string; endDate: string }>({
      query: ({ startDate, endDate }) => `/reports/bookings?start_date=${startDate}&end_date=${endDate}`,
      providesTags: ['Report'],
    }),
    getRoomsReport: builder.query<any, void>({
      query: () => '/reports/rooms',
      providesTags: ['Report'],
    }),
    
    // Customer specific endpoints
    getAvailableRooms: builder.query<any[], { checkIn: string; checkOut: string; guests?: number }>({
      query: ({ checkIn, checkOut, guests }) => {
        const params = new URLSearchParams({
          check_in: checkIn,
          check_out: checkOut,
          ...(guests && { guests: guests.toString() })
        });
        return `/room/available?${params}`;
      },
      providesTags: ['Room'],
    }),
    
    getRoomsByType: builder.query<any[], number>({
      query: (typeId) => `/room/type/${typeId}`,
      providesTags: ['Room'],
    }),
    
    getRoomsByStatus: builder.query<any[], string>({
      query: (status) => `/room/status/${status}`,
      providesTags: ['Room'],
    }),
    
    getBookingsByGuest: builder.query<{ bookings: any[] }, string>({
      query: (guestId) => `/bookings/guest/${guestId}`,
      providesTags: ['Booking'],
    }),
    
    getBookingsByDate: builder.query<any[], { startDate: string; endDate: string }>({
      query: ({ startDate, endDate }) => `/bookings/dates/?start_date=${startDate}&end_date=${endDate}`,
      providesTags: ['Booking'],
    }),
    
    // Guest search endpoints
    getGuestById: builder.query<any, string>({
      query: (id) => `/guest/${id}`,
      providesTags: ['Guest'],
    }),
    
    searchGuestByEmail: builder.query<any[], string>({
      query: (email) => `/guest/email/${email}`,
      providesTags: ['Guest'],
    }),
    
    searchGuestByName: builder.query<any[], string>({
      query: (name) => `/guest/name/${name}`,
      providesTags: ['Guest'],
    }),
    
    // Room Images endpoints
    getRoomImages: builder.query<any[], string>({
      query: (roomId) => `/filestorage/room-photos/${roomId}`,
      providesTags: ['Room'],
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
      invalidatesTags: ['Room'],
    }),
    deleteRoomImage: builder.mutation<any, { roomId: string; fileId: string }>({
      query: ({ roomId, fileId }) => ({
        url: `/filestorage/room-photos/${roomId}/${fileId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Room'],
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

export const store = configureStore({
  reducer: {
    auth: authSlice,
    [innalyCoreApi.reducerPath]: innalyCoreApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }).concat(innalyCoreApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Export hooks
export const {
  // Auth
  useLoginMutation,
  useGetGuestByEmailQuery,
  useLazyGetGuestByEmailQuery,
  // Users
  useGetAllUsersQuery,
  useGetUserByIdQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
  useSetUserActiveStatusMutation,
  // Rooms
  useGetAllRoomsQuery,
  useUpdateRoomMutation,
  useCreateRoomMutation,
  useGetRoomByIdQuery,
  useDeleteRoomMutation,
  // Room Types
  useGetAllRoomTypesQuery,
  useGetRoomTypeByIdQuery,
  useCreateRoomTypeMutation,
  useUpdateRoomTypeMutation,
  useDeleteRoomTypeMutation,
  // Bookings
  useGetAllBookingsQuery,
  useGetBookingByIdQuery,
  useCreateBookingMutation,
  useUpdateBookingMutation,
  useCancelBookingMutation,
  useDeleteBookingMutation,
  // Guests
  useGetAllGuestsQuery,
  useCreateGuestMutation,
  useUpdateGuestMutation,
  useDeleteGuestMutation,
  // Payments
  useGetAllPaymentsQuery,
  useGetPaymentsByBookingQuery,
  useCreatePaymentMutation,
  useUpdatePaymentMutation,
  useDeletePaymentMutation,
  // Roles
  useGetAllRolesQuery,
  useGetRoleByIdQuery,
  useCreateRoleMutation,
  useUpdateRoleMutation,
  useDeleteRoleMutation,
  // Reports
  useGetOccupancyReportQuery,
  useGetRevenueReportQuery,
  useGetBookingsReportQuery,
  useGetRoomsReportQuery,
  // Customer specific
  useGetAvailableRoomsQuery,
  useGetRoomsByTypeQuery,
  useGetRoomsByStatusQuery,
  useGetBookingsByGuestQuery,
  useGetBookingsByDateQuery,
  useGetGuestByIdQuery,
  useSearchGuestByEmailQuery,
  useSearchGuestByNameQuery,
  // Room Images
  useGetRoomImagesQuery,
  useUploadRoomImageMutation,
  useDeleteRoomImageMutation,
  // Profile Photos
  useGetUserProfilePhotoQuery,
  useUpdateUserProfilePhotoMutation,
  useDeleteUserProfilePhotoMutation,
  useGetGuestProfilePhotoQuery,
  useUpdateGuestProfilePhotoMutation,
  useDeleteGuestProfilePhotoMutation,
} = innalyCoreApi;
