import { StateCreator } from 'zustand';

type CurrentRoute = {
  id: string;
  name: string;
  pattern: string;
};

export interface RouteSlice {
  currentRoute: CurrentRoute | null;
  setCurrentRoute: (currentRoute: CurrentRoute) => void;
}

export const createRouteSlice: StateCreator<RouteSlice, [], [], RouteSlice> = (set) => ({
  currentRoute: null,
  setCurrentRoute(currentRoute) {
    set({ currentRoute });
  }
});
