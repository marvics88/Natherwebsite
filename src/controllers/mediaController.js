import { portfolioState } from "../state/portfolioState.js";
export function openVideo(video) { portfolioState.set({ activeVideo: video }); }
export function closeVideo() { portfolioState.set({ activeVideo: null }); }
export function togglePlayback(videoEl) { if (!videoEl) return; videoEl.paused ? videoEl.play().catch(() => {}) : videoEl.pause(); }
export async function copyLink(text) { try { await navigator.clipboard.writeText(text); return true; } catch { return false; } }
export function loadLocalVideo(file, onVideo) {
  if (!file || !file.type.startsWith("video/")) return;
  const url = URL.createObjectURL(file);
  onVideo({ id: file.name, title: file.name, src: url, local: true });
  return () => URL.revokeObjectURL(url);
}
export function bindKeyboardShortcuts() {
  const handler = (event) => { if (event.key === "Escape") { closeVideo(); portfolioState.set({ inquiryOpen: false, mobileNavOpen: false }); } };
  window.addEventListener("keydown", handler);
  return () => window.removeEventListener("keydown", handler);
}
