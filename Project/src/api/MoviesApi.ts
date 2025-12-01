import { IMovie, Movies } from "../models/Movie";
import { BASE_URL, defaultConfig } from "./config";
import { validateResponse } from "./validateResponse";

// Получение всех фильмов
export const getMovies = async (): Promise<Movies> => {
  return fetch(`${BASE_URL}/movie`, defaultConfig)
    .then(validateResponse<Movies>);
};

// Получение топ-10 фильмов
export const getTop10Movies = async (): Promise<Movies> => {
  return fetch(`${BASE_URL}/movie/top10`, defaultConfig)
    .then(validateResponse<Movies>);
};

// Получение фильма по ID
export const getMovie = async (movieId: string | number): Promise<IMovie> => {
  return fetch(`${BASE_URL}/movie/${movieId}`, defaultConfig)
    .then(validateResponse<IMovie>);
};

// Получение случайного фильма
export const getRandomMovie = async (): Promise<IMovie> => {
  return fetch(`${BASE_URL}/movie/random`, defaultConfig)
    .then(validateResponse<IMovie>);
};

// Получение жанров
export const getGenres = async (): Promise<string[]> => {
  return fetch(`${BASE_URL}/movie/genres`, defaultConfig)
    .then(validateResponse<string[]>);
};

// Поиск фильмов по названию
export const searchMovie= async (query: string): Promise<Movies> => {
  if (!query.trim()) return [];

  const url = `${BASE_URL}/movie?title=${encodeURIComponent(query)}&count=5`;
  const response = await fetch(url, defaultConfig);
  const data = await response.json();

  return Array.isArray(data) ? data : [];
};