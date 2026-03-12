"use client";

import { create } from "zustand";

interface UserState {
  id: string | null;
  name: string | null;
  email: string | null;
  image: string | null;
  level: number;
  xp: number;
  className: string | null;
  anamnesisComplete: boolean;
  setUser: (user: Partial<UserState>) => void;
  clearUser: () => void;
}

const initialState = {
  id: null,
  name: null,
  email: null,
  image: null,
  level: 1,
  xp: 0,
  className: null,
  anamnesisComplete: false,
};

export const useUserStore = create<UserState>((set) => ({
  ...initialState,

  setUser: (user) => set((state) => ({ ...state, ...user })),

  clearUser: () => set(initialState),
}));
