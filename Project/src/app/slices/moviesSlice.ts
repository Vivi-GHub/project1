import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IMovie } from "../../models/Movie";
import Api from "../../api/api";

interface MoviesState {
  movies: IMovie[];
  topMovies: IMovie[];
  randomMovie: IMovie | null;
  currentMovie: IMovie | null;
  loading: boolean;
  error: string | null;
}

const initialState: MoviesState = {
  movies: [],
  topMovies: [],
  randomMovie: null,
  currentMovie: null,
  loading: false,
  error: null,
};

export const fetchMovies = createAsyncThunk<IMovie[]>(
  "movies/fetchMovies",
  async () => {
    return await Api.Movies.getMovies();
  }
);

export const fetchTopMovies = createAsyncThunk<IMovie[]>(
  "movies/fetchTopMovies",
  async () => {
    return await Api.Movies.getTop10Movies();
  }
);

export const fetchRandomMovie = createAsyncThunk<IMovie>(
  "movies/fetchRandomMovie",
  async () => {
    return await Api.Movies.getRandomMovie();
  }
);

export const fetchMovieById = createAsyncThunk<IMovie, string>(
  "movies/fetchMovieById",
  async (id) => {
    return await Api.Movies.getMovie(id);
  }
);

const moviesSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {
    clearCurrentMovie(state) {
      state.currentMovie = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchMovies
      .addCase(fetchMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMovies.fulfilled, (state, action: PayloadAction<IMovie[]>) => {
        state.loading = false;
        state.movies = action.payload;
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Ошибка загрузки фильмов";
      })

      // fetchTopMovies
      .addCase(fetchTopMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTopMovies.fulfilled, (state, action: PayloadAction<IMovie[]>) => {
        state.loading = false;
        state.topMovies = action.payload;
      })
      .addCase(fetchTopMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Ошибка загрузки топ-10 фильмов";
        state.topMovies = [];
      })

      // fetchRandomMovie
      .addCase(fetchRandomMovie.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRandomMovie.fulfilled, (state, action) => {
        state.loading = false;
        state.randomMovie = action.payload;
      })
      .addCase(fetchRandomMovie.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Ошибка загрузки случайного фильма";
        state.randomMovie = null;
      })

      // fetchMovieById
      .addCase(fetchMovieById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMovieById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentMovie = action.payload;
      })
      .addCase(fetchMovieById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Ошибка загрузки фильма";
      });
  },
});

export const { clearCurrentMovie } = moviesSlice.actions;
export default moviesSlice.reducer;
