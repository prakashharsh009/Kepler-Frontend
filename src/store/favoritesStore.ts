import {create} from 'zustand';
import {Team} from '../types';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface FavoritesState {
  favoriteTeams: Team[];
  addFavorite: (team: Team) => Promise<void>;
  removeFavorite: (teamId: string) => Promise<void>;
  isFavorite: (teamId: string) => boolean;
  loadFavorites: () => Promise<void>;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favoriteTeams: [],

  addFavorite: async (team) => {
    const current = get().favoriteTeams;
    if (!current.find((t) => t.id === team.id)) {
      const updated = [...current, team];
      await AsyncStorage.setItem('favorites', JSON.stringify(updated));
      set({favoriteTeams: updated});
    }
  },

  removeFavorite: async (teamId) => {
    const updated = get().favoriteTeams.filter((t) => t.id !== teamId);
    await AsyncStorage.setItem('favorites', JSON.stringify(updated));
    set({favoriteTeams: updated});
  },

  isFavorite: (teamId) => {
    return get().favoriteTeams.some((t) => t.id === teamId);
  },

  loadFavorites: async () => {
    const favoritesStr = await AsyncStorage.getItem('favorites');
    if (favoritesStr) {
      const favorites = JSON.parse(favoritesStr);
      set({favoriteTeams: favorites});
    }
  },
}));
