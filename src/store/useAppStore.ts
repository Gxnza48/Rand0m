import { create } from "zustand"
import { persist } from "zustand/middleware"

interface AppState {
  favorites: string[]
  recent: string[]
  soundEnabled: boolean
  addFavorite: (id: string) => void
  removeFavorite: (id: string) => void
  addRecent: (id: string) => void
  toggleSound: () => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      favorites: [],
      recent: [],
      soundEnabled: true,
      addFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.includes(id)
            ? state.favorites
            : [...state.favorites, id],
        })),
      removeFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.filter((fav) => fav !== id),
        })),
      addRecent: (id) =>
        set((state) => ({
          recent: [id, ...state.recent.filter((r) => r !== id)].slice(0, 10),
        })),
      toggleSound: () =>
        set((state) => ({ soundEnabled: !state.soundEnabled })),
    }),
    {
      name: "rand0m-storage",
    }
  )
)
