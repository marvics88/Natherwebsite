import { useSyncExternalStore } from "react";
let state = { filter: "all", activeVideo: null, mobileNavOpen: false, inquiryOpen: false };
const listeners = new Set();
const emit = () => listeners.forEach((fn) => fn());
export const portfolioState = {
  get: () => state,
  subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  set(patch) { state = { ...state, ...patch }; emit(); },
};
export function usePortfolioState() { return useSyncExternalStore(portfolioState.subscribe, portfolioState.get, portfolioState.get); }
