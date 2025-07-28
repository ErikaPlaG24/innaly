export { store } from './store';
export type { RootState, AppDispatch } from './store';
export { useAppDispatch, useAppSelector } from './hooks';
export { ReduxProvider } from './ReduxProvider';

// API exports
export { innalyCoreApi } from './api/innalyCoreApi';
export type { 
  User, 
  Guest, 
  Room, 
  RoomType, 
  Booking, 
  Payment, 
  LoginRequest, 
  CreateUserRequest 
} from './api/innalyCoreApi';

// Slice exports - importing and re-exporting selectively to avoid conflicts
import authSlice, * as authActions from './slices/authSlice';
import bookingsSlice, * as bookingsActions from './slices/bookingsSlice';
import roomsSlice, * as roomsActions from './slices/roomsSlice';
import usersSlice, * as usersActions from './slices/usersSlice';
import paymentsSlice, * as paymentsActions from './slices/paymentsSlice';
import dashboardSlice, * as dashboardActions from './slices/dashboardSlice';

export {
  authSlice,
  bookingsSlice,
  roomsSlice,
  usersSlice,
  paymentsSlice,
  dashboardSlice,
};

export {
  authActions,
  bookingsActions,
  roomsActions,
  usersActions,
  paymentsActions,
  dashboardActions,
};
