import { innalyCoreApi } from './innalyCoreApi';

// Extender la API base con endpoints específicos para administración
export const adminApi = innalyCoreApi.injectEndpoints({
  endpoints: (builder) => ({
    // Dashboard específico
    getDashboardStats: builder.query<any, void>({
      query: () => '/admin/dashboard/stats',
      providesTags: ['Booking', 'Room', 'Payment'],
    }),

    // Roles CRUD
    getAllRoles: builder.query<any, void>({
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

    // Usuarios con filtros avanzados
    getUsersByRole: builder.query<any[], number>({
      query: (roleId) => `/user/role/${roleId}`,
      providesTags: ['User'],
    }),
    getUsersByStatus: builder.query<any[], boolean>({
      query: (isActive) => `/user/active/${isActive}`,
      providesTags: ['User'],
    }),
    searchUsersByName: builder.query<any[], string>({
      query: (name) => `/user/name/${name}`,
      providesTags: ['User'],
    }),
    setUserActiveStatus: builder.mutation<void, { userId: string; isActive: boolean }>({
      query: ({ userId, isActive }) => ({
        url: `/user/${userId}/active`,
        method: 'PATCH',
        body: isActive,
      }),
      invalidatesTags: ['User'],
    }),

    // Habitaciones con filtros
    getRoomsByFloor: builder.query<any[], number>({
      query: (floor) => `/room/floor/${floor}`,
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
    getRoomByNumber: builder.query<any, string>({
      query: (roomNumber) => `/room/${roomNumber}`,
      providesTags: ['Room'],
    }),

    // Reservas con filtros avanzados
    getBookingsByGuest: builder.query<any[], string>({
      query: (guestId) => `/bookings/guest/${guestId}`,
      providesTags: ['Booking'],
    }),
    getBookingsByRoom: builder.query<any[], string>({
      query: (roomId) => `/bookings/room/${roomId}`,
      providesTags: ['Booking'],
    }),
    getBookingsByStatus: builder.query<any[], string>({
      query: (status) => `/bookings/status/${status}`,
      providesTags: ['Booking'],
    }),
    getBookingsByDateRange: builder.query<any[], { startDate: string; endDate: string }>({
      query: ({ startDate, endDate }) => `/bookings/dates/?start_date=${startDate}&end_date=${endDate}`,
      providesTags: ['Booking'],
    }),

    // Pagos con filtros
    getPaymentsByMethod: builder.query<any[], string>({
      query: (method) => `/payment/method/${method}`,
      providesTags: ['Payment'],
    }),
    getPaymentsByStatus: builder.query<any[], string>({
      query: (status) => `/payment/status/${status}`,
      providesTags: ['Payment'],
    }),
    getPaymentsByAmountRange: builder.query<any[], { minAmount: number; maxAmount: number }>({
      query: ({ minAmount, maxAmount }) => `/payment/amount/?min_amount=${minAmount}&max_amount=${maxAmount}`,
      providesTags: ['Payment'],
    }),

    // Huéspedes
    getAllGuests: builder.query<any[], void>({
      query: () => '/guest/',
      providesTags: ['Guest'],
    }),
    getGuestById: builder.query<any, string>({
      query: (guestId) => `/guest/${guestId}`,
      providesTags: ['Guest'],
    }),
    searchGuestsByName: builder.query<any[], string>({
      query: (name) => `/guest/name/${name}`,
      providesTags: ['Guest'],
    }),
    searchGuestsByContact: builder.query<any[], string>({
      query: (contact) => `/guest/contact/${contact}`,
      providesTags: ['Guest'],
    }),
    createGuest: builder.mutation<any, any>({
      query: (guestData) => ({
        url: '/guest/',
        method: 'POST',
        body: guestData,
      }),
      invalidatesTags: ['Guest'],
    }),
    updateGuest: builder.mutation<any, { guestId: string; guestData: any }>({
      query: ({ guestId, guestData }) => ({
        url: `/guest/${guestId}`,
        method: 'PUT',
        body: guestData,
      }),
      invalidatesTags: ['Guest'],
    }),
    deleteGuest: builder.mutation<any, string>({
      query: (guestId) => ({
        url: `/guest/${guestId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Guest'],
    }),

    // Room Types con búsqueda
    searchRoomTypes: builder.query<any[], { capacity?: number; maxPrice?: number }>({
      query: (params) => {
        const searchParams = new URLSearchParams();
        if (params.capacity) searchParams.append('capacity', params.capacity.toString());
        if (params.maxPrice) searchParams.append('max_price', params.maxPrice.toString());
        return `/roomtype/search/?${searchParams.toString()}`;
      },
      providesTags: ['RoomType'],
    }),
  }),
});

// Export hooks
export const {
  useGetDashboardStatsQuery,
  useGetAllRolesQuery,
  useGetRoleByIdQuery,
  useCreateRoleMutation,
  useUpdateRoleMutation,
  useDeleteRoleMutation,
  useGetUsersByRoleQuery,
  useGetUsersByStatusQuery,
  useSearchUsersByNameQuery,
  useSetUserActiveStatusMutation,
  useGetRoomsByFloorQuery,
  useGetRoomsByTypeQuery,
  useGetRoomsByStatusQuery,
  useGetRoomByNumberQuery,
  useGetBookingsByGuestQuery,
  useGetBookingsByRoomQuery,
  useGetBookingsByStatusQuery,
  useGetBookingsByDateRangeQuery,
  useGetPaymentsByMethodQuery,
  useGetPaymentsByStatusQuery,
  useGetPaymentsByAmountRangeQuery,
  useGetAllGuestsQuery,
  useGetGuestByIdQuery,
  useSearchGuestsByNameQuery,
  useSearchGuestsByContactQuery,
  useCreateGuestMutation,
  useUpdateGuestMutation,
  useDeleteGuestMutation,
  useSearchRoomTypesQuery,
} = adminApi;
