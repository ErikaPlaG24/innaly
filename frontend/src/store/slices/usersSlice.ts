import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '../api/innalyCoreApi';

interface UsersState {
  users: User[];
  currentUser: User | null;
  filters: {
    role: string;
    status: string;
    search: string;
  };
  loading: boolean;
  error: string | null;
}

const initialState: UsersState = {
  users: [],
  currentUser: null,
  filters: {
    role: 'Todos',
    status: 'Todos',
    search: '',
  },
  loading: false,
  error: null,
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUsers: (state, action: PayloadAction<User[]>) => {
      state.users = action.payload;
    },
    setCurrentUser: (state, action: PayloadAction<User | null>) => {
      state.currentUser = action.payload;
    },
    updateUserStatus: (state, action: PayloadAction<{ id: string; isActive: boolean }>) => {
      const user = state.users.find(u => u.user_id === action.payload.id);
      if (user) {
        user.is_active = action.payload.isActive;
      }
    },
    setRoleFilter: (state, action: PayloadAction<string>) => {
      state.filters.role = action.payload;
    },
    setStatusFilter: (state, action: PayloadAction<string>) => {
      state.filters.status = action.payload;
    },
    setSearchFilter: (state, action: PayloadAction<string>) => {
      state.filters.search = action.payload;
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
  setUsers,
  setCurrentUser,
  updateUserStatus,
  setRoleFilter,
  setStatusFilter,
  setSearchFilter,
  setLoading,
  setError,
} = usersSlice.actions;

export default usersSlice.reducer;
