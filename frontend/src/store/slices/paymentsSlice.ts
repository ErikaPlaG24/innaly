import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Payment } from '../api/innalyCoreApi';

interface PaymentsState {
  payments: Payment[];
  currentPayment: Payment | null;
  filters: {
    status: string;
    method: string;
    dateRange: {
      start: string | null;
      end: string | null;
    };
    amountRange: {
      min: number | null;
      max: number | null;
    };
  };
  loading: boolean;
  error: string | null;
}

const initialState: PaymentsState = {
  payments: [],
  currentPayment: null,
  filters: {
    status: 'Todos',
    method: 'Todos',
    dateRange: {
      start: null,
      end: null,
    },
    amountRange: {
      min: null,
      max: null,
    },
  },
  loading: false,
  error: null,
};

const paymentsSlice = createSlice({
  name: 'payments',
  initialState,
  reducers: {
    setPayments: (state, action: PayloadAction<Payment[]>) => {
      state.payments = action.payload;
    },
    setCurrentPayment: (state, action: PayloadAction<Payment | null>) => {
      state.currentPayment = action.payload;
    },
    updatePaymentStatus: (state, action: PayloadAction<{ id: string; status: string }>) => {
      const payment = state.payments.find(p => p.payment_id === action.payload.id);
      if (payment) {
        payment.status = action.payload.status as any;
      }
    },
    setStatusFilter: (state, action: PayloadAction<string>) => {
      state.filters.status = action.payload;
    },
    setMethodFilter: (state, action: PayloadAction<string>) => {
      state.filters.method = action.payload;
    },
    setDateRangeFilter: (state, action: PayloadAction<{ start: string | null; end: string | null }>) => {
      state.filters.dateRange = action.payload;
    },
    setAmountRangeFilter: (state, action: PayloadAction<{ min: number | null; max: number | null }>) => {
      state.filters.amountRange = action.payload;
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
  setPayments,
  setCurrentPayment,
  updatePaymentStatus,
  setStatusFilter,
  setMethodFilter,
  setDateRangeFilter,
  setAmountRangeFilter,
  setLoading,
  setError,
} = paymentsSlice.actions;

export default paymentsSlice.reducer;
