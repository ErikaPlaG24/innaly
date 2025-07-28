import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface DashboardStats {
  totalRooms: number;
  occupiedRooms: number;
  availableRooms: number;
  maintenanceRooms: number;
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  totalRevenue: number;
  monthlyRevenue: number;
  totalGuests: number;
}

interface DashboardState {
  stats: DashboardStats;
  chartData: {
    occupancyChart: any[];
    revenueChart: any[];
    bookingsChart: any[];
  };
  loading: boolean;
  error: string | null;
  lastUpdated: string | null;
}

const initialState: DashboardState = {
  stats: {
    totalRooms: 0,
    occupiedRooms: 0,
    availableRooms: 0,
    maintenanceRooms: 0,
    totalBookings: 0,
    pendingBookings: 0,
    confirmedBookings: 0,
    totalRevenue: 0,
    monthlyRevenue: 0,
    totalGuests: 0,
  },
  chartData: {
    occupancyChart: [],
    revenueChart: [],
    bookingsChart: [],
  },
  loading: false,
  error: null,
  lastUpdated: null,
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setStats: (state, action: PayloadAction<DashboardStats>) => {
      state.stats = action.payload;
      state.lastUpdated = new Date().toISOString();
    },
    setChartData: (state, action: PayloadAction<{ type: string; data: any[] }>) => {
      const { type, data } = action.payload;
      if (type === 'occupancy') {
        state.chartData.occupancyChart = data;
      } else if (type === 'revenue') {
        state.chartData.revenueChart = data;
      } else if (type === 'bookings') {
        state.chartData.bookingsChart = data;
      }
    },
    updateStat: (state, action: PayloadAction<{ key: keyof DashboardStats; value: number }>) => {
      const { key, value } = action.payload;
      state.stats[key] = value;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    refreshStats: (state) => {
      state.loading = true;
      state.error = null;
    },
  },
});

export const {
  setStats,
  setChartData,
  updateStat,
  setLoading,
  setError,
  refreshStats,
} = dashboardSlice.actions;

export default dashboardSlice.reducer;
