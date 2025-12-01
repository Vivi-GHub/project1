import { getProfile, login, logout, register } from "./AuthApi";
import { addFavorite, getFavorites, removeFavorite } from "./FavoritesApi";
import { getMovies, getMovie, getTop10Movies, getRandomMovie, getGenres } from "./MoviesApi";

const Api = {
  Movies: {
    getMovies,
    getMovie,
    getTop10Movies,
    getRandomMovie,
    getGenres,
  },
  Favorites: {
    getFavorites,
    addFavorite,
    removeFavorite
  },

  Auth: {
    login,
    logout,
    register,
    getProfile
  },
};

export default Api;