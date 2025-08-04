import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface User {
  user_id: string;
  role_id: number;
  first_name: string;
  last_name: string;
  email: string;
  username: string;
  phone?: string;
  is_active: boolean;
  profile_photo?: string;
}

interface Guest {
  guest_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  birthdate?: string;
  address?: string;
  created_at?: string;
  profile_photo?: string;
}

interface AuthState {
  user: User | null;
  guest: Guest | null;
  token: string | null;
  isAuthenticated: boolean;
  userType: 'staff' | 'guest' | null;
  loading: boolean;
  error: string | null;
}

// Estado inicial limpio (sin acceso a localStorage durante SSR)
const initialState: AuthState = {
  user: null,
  guest: null,
  token: null,
  isAuthenticated: false,
  userType: null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action: PayloadAction<{ user?: User; guest?: Guest; token: string; userType: 'staff' | 'guest' }>) => {
      state.loading = false;
      state.user = action.payload.user || null;
      state.guest = action.payload.guest || null;
      state.token = action.payload.token;
      state.userType = action.payload.userType;
      state.isAuthenticated = true;
      state.error = null;
    },
    loginFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
      state.isAuthenticated = false;
    },
    logout: (state) => {
      state.user = null;
      state.guest = null;
      state.token = null;
      state.userType = null;
      state.isAuthenticated = false;
      state.error = null;
      
      // Limpiar localStorage
      if (typeof window !== 'undefined') {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user_type');
        localStorage.removeItem('user_data');
        localStorage.removeItem('guest_data');
      }
    },
    clearError: (state) => {
      state.error = null;
    },
    hydrateAuth: (state) => {
      if (typeof window !== 'undefined') {
        try {
          const authToken = localStorage.getItem('auth_token');
          const userType = localStorage.getItem('user_type') as 'staff' | 'guest' | null;
          const userData = localStorage.getItem('user_data');
          const guestData = localStorage.getItem('guest_data');

          console.log('hydrateAuth: Datos encontrados:', {
            authToken,
            userType,
            userData: userData ? 'presente' : 'ausente',
            guestData: guestData ? 'presente' : 'ausente'
          });

          if (authToken && userType) {
            state.user = userData ? JSON.parse(userData) : null;
            state.guest = guestData ? JSON.parse(guestData) : null;
            state.token = authToken;
            state.isAuthenticated = true;
            state.userType = userType;
            console.log('hydrateAuth: Estado hidratado exitosamente');
          } else {
            console.log('hydrateAuth: No hay datos válidos para hidratar');
          }
        } catch (error) {
          console.error('Error hidratando autenticación:', error);
        }
      }
    },
    updateUserProfilePhoto: (state, action: PayloadAction<string>) => {
      if (state.user) {
        state.user.profile_photo = action.payload;
        // Actualizar localStorage
        if (typeof window !== 'undefined') {
          localStorage.setItem('user_data', JSON.stringify(state.user));
        }
      }
    },
    updateGuestProfilePhoto: (state, action: PayloadAction<string>) => {
      if (state.guest) {
        state.guest.profile_photo = action.payload;
        // Actualizar localStorage
        if (typeof window !== 'undefined') {
          localStorage.setItem('guest_data', JSON.stringify(state.guest));
        }
      }
    },
  },
});

export const { loginStart, loginSuccess, loginFailure, logout, clearError, hydrateAuth, updateUserProfilePhoto, updateGuestProfilePhoto } = authSlice.actions;
export default authSlice.reducer;
