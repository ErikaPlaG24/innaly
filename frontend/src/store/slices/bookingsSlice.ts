import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Booking } from '../api/innalyCoreApi';

interface BookingsState {
  bookings: Booking[];
  currentBooking: Booking | null;
  filters: {
    status: string;
    search: string;
    dateRange: {
      start: string | null;
      end: string | null;
    };
  };
  loading: boolean;
  error: string | null;
}

const initialState: BookingsState = {
  bookings: [],
  currentBooking: null,
  filters: {
    status: 'Todos',
    search: '',
    dateRange: {
      start: null,
      end: null,
    },
  },
  loading: false,
  error: null,
};

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    setBookings: (state, action: PayloadAction<Booking[]>) => {
      state.bookings = action.payload;
    },
    setCurrentBooking: (state, action: PayloadAction<Booking | null>) => {
      state.currentBooking = action.payload;
    },
    updateBookingStatus: (state, action: PayloadAction<{ id: string; status: string }>) => {
      const booking = state.bookings.find(b => b.booking_id === action.payload.id);
      if (booking) {
        booking.status = action.payload.status as any;
      }
    },
    setStatusFilter: (state, action: PayloadAction<string>) => {
      state.filters.status = action.payload;
    },
    setSearchFilter: (state, action: PayloadAction<string>) => {
      state.filters.search = action.payload;
    },
    setDateRangeFilter: (state, action: PayloadAction<{ start: string | null; end: string | null }>) => {
      state.filters.dateRange = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setBookings,
  setCurrentBooking,
  updateBookingStatus,
  setStatusFilter,
  setSearchFilter,
  setDateRangeFilter,
  setLoading,
  setError,
} = bookingsSlice.actions;

export default bookingsSlice.reducer;
