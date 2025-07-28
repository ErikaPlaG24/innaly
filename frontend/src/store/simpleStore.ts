import { configureStore } from '@reduxjs/toolkit';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// API simple para resolver el error inmediatamente
const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api',
  }),
  tagTypes: ['User', 'Room', 'Booking', 'Payment'],
  endpoints: (builder) => ({
    getUsers: builder.query<any[], void>({
      query: () => '/user/',
      providesTags: ['User'],
    }),
    getRooms: builder.query<any[], void>({
      query: () => '/room/',
      providesTags: ['Room'],
    }),
    getBookings: builder.query<any[], void>({
      query: () => '/bookings/',
      providesTags: ['Booking'],
    }),
  }),
});

export const store = configureStore({
  reducer: {
    api: api.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Export hooks
export const { useGetUsersQuery, useGetRoomsQuery, useGetBookingsQuery } = api;
