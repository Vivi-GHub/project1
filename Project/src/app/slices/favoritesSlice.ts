import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IMovie } from "../../models/Movie";
import Api from "../../api/api.ts";
import { logoutUser } from "./authSlice.ts";

interface FavoritesState {
  movies: IMovie[];
}

const initialState: FavoritesState = {
  movies: [],
};

export const fetchFavorites = createAsyncThunk(
  "favorites/fetchFavorites",
  async () => {
    return await Api.Favorites.getFavorites();
  }
);

export const addFavoriteAsync = createAsyncThunk(
  "favorites/addFavorite",
  async (movie: IMovie) => {
    await Api.Favorites.addFavorite(movie.id);
    return movie;
  }
);

export const removeFavoriteAsync = createAsyncThunk(
  "favorites/removeFavorite",
  async (movieId: number) => {
    await Api.Favorites.removeFavorite(movieId);
    return movieId;
  }
);

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    setFavorites: (state, action: PayloadAction<IMovie[]>) => {
      state.movies = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Добавление избранного
      .addCase(addFavoriteAsync.fulfilled, (state, action) => {
        if (!state.movies.find((m) => m.id === action.payload.id)) {
          state.movies.push(action.payload);
        }
      })
      // Удаление избранного
      .addCase(removeFavoriteAsync.fulfilled, (state, action) => {
        state.movies = state.movies.filter((m) => m.id !== action.payload);
      })
      // Получение избранного
      .addCase(fetchFavorites.fulfilled, (state, action) => {
        state.movies = action.payload;
      })
      // Очистка при логауте
    .addCase(logoutUser.fulfilled, (state) => {
      state.movies = [];
    });
  },
});

export const { setFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;