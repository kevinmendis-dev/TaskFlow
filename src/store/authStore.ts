import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

interface AuthState {
  token: string | null
  login: () => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      login: () => set({ token: `demo-${Date.now()}` }),
      logout: () => set({ token: null }),
    }),
    { name: 'taskflow-auth', storage: createJSONStorage(() => sessionStorage) },
  ),
)