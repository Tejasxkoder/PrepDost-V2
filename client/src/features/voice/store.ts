import { create } from "zustand";

/**
 * The `start` call returns the interviewer's first spoken line. We hand it to the session page
 * through this tiny store (audio is far too large for a URL) and play it exactly once.
 */
interface PendingAudio {
  interviewId: string;
  audioBase64: string;
  audioMimeType: string;
}

interface VoiceStore {
  pending: PendingAudio | null;
  setPending: (audio: PendingAudio) => void;
  take: (interviewId: string) => PendingAudio | null;
}

export const useVoiceStore = create<VoiceStore>((set, get) => ({
  pending: null,
  setPending: (pending) => set({ pending }),
  take: (interviewId) => {
    const { pending } = get();
    if (!pending || pending.interviewId !== interviewId) return null;
    set({ pending: null });
    return pending;
  },
}));
