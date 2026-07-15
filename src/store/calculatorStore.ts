import { create } from 'zustand';
import { Room, House, Family, CalculationResult, UserPreferences } from '@/types';
import { getDefaultPreferences } from '@/utils/recommendationEngine';

interface CalculatorStore {
  house: House;
  rooms: Room[];
  family: Family;
  preferences: UserPreferences;
  currentStep: number;
  result: CalculationResult | null;
  setHouse: (house: Partial<House>) => void;
  addRoom: (room: Omit<Room, 'id'>) => void;
  updateRoom: (id: string, room: Partial<Room>) => void;
  removeRoom: (id: string) => void;
  setRooms: (rooms: Room[]) => void;
  setFamily: (family: Partial<Family>) => void;
  setPreferences: (preferences: Partial<UserPreferences>) => void;
  setCurrentStep: (step: number) => void;
  setResult: (result: CalculationResult | null) => void;
  reset: () => void;
}

const defaultHouse: House = {
  id: '',
  name: '',
  totalArea: 0,
  floorHeight: 2.8,
  insulation: 'average',
  city: '',
  climateZone: '',
};

const defaultFamily: Family = {
  members: 3,
  dailyUsageHours: 8,
  tempPreference: 'comfortable',
};

export const useCalculatorStore = create<CalculatorStore>((set) => ({
  house: defaultHouse,
  rooms: [],
  family: defaultFamily,
  preferences: getDefaultPreferences(),
  currentStep: 0,
  result: null,
  setHouse: (partial) =>
    set((state) => ({ house: { ...state.house, ...partial } })),
  addRoom: (room) =>
    set((state) => ({
      rooms: [...state.rooms, { ...room, id: `room-${Date.now()}` }],
    })),
  updateRoom: (id, partial) =>
    set((state) => ({
      rooms: state.rooms.map((room) =>
        room.id === id ? { ...room, ...partial } : room
      ),
    })),
  removeRoom: (id) =>
    set((state) => ({ rooms: state.rooms.filter((room) => room.id !== id) })),
  setRooms: (rooms) => set({ rooms }),
  setFamily: (partial) =>
    set((state) => ({ family: { ...state.family, ...partial } })),
  setPreferences: (partial) =>
    set((state) => ({ preferences: { ...state.preferences, ...partial } })),
  setCurrentStep: (step) => set({ currentStep: step }),
  setResult: (result) => set({ result }),
  reset: () =>
    set({
      house: defaultHouse,
      rooms: [],
      family: defaultFamily,
      preferences: getDefaultPreferences(),
      currentStep: 0,
      result: null,
    }),
}));
