import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Room, RoomType } from '../api/innalyCoreApi';

interface RoomsState {
  rooms: Room[];
  roomTypes: RoomType[];
  currentRoom: Room | null;
  filters: {
    status: string;
    floor: number | null;
    type: number | null;
    search: string;
  };
  loading: boolean;
  error: string | null;
}

const initialState: RoomsState = {
  rooms: [],
  roomTypes: [],
  currentRoom: null,
  filters: {
    status: 'Todos',
    floor: null,
    type: null,
    search: '',
  },
  loading: false,
  error: null,
};

const roomsSlice = createSlice({
  name: 'rooms',
  initialState,
  reducers: {
    setRooms: (state, action: PayloadAction<Room[]>) => {
      state.rooms = action.payload;
    },
    setRoomTypes: (state, action: PayloadAction<RoomType[]>) => {
      state.roomTypes = action.payload;
    },
    setCurrentRoom: (state, action: PayloadAction<Room | null>) => {
      state.currentRoom = action.payload;
    },
    updateRoomStatus: (state, action: PayloadAction<{ id: string; status: string }>) => {
      const room = state.rooms.find(r => r.room_id === action.payload.id);
      if (room) {
        room.status = action.payload.status as any;
      }
    },
    setStatusFilter: (state, action: PayloadAction<string>) => {
      state.filters.status = action.payload;
    },
    setFloorFilter: (state, action: PayloadAction<number | null>) => {
      state.filters.floor = action.payload;
    },
    setTypeFilter: (state, action: PayloadAction<number | null>) => {
      state.filters.type = action.payload;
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
  setRooms,
  setRoomTypes,
  setCurrentRoom,
  updateRoomStatus,
  setStatusFilter,
  setFloorFilter,
  setTypeFilter,
  setSearchFilter,
  setLoading,
  setError,
} = roomsSlice.actions;

export default roomsSlice.reducer;
