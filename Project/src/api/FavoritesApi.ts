import { BASE_URL, defaultConfig } from "./config";
import { Movies } from "../models/Movie";
import { validateResponse } from "./validateResponse";

// Получение избранных фильмов
export const getFavorites = async (): Promise<Movies> => {
  return fetch(`${BASE_URL}/favorites`, {
    ...defaultConfig,
    method: "GET",
    credentials: "include",
  }).then(validateResponse<Movies>);
};

// Добавление фильма в избранное
export const addFavorite = async (movieId: string | number): Promise<{ result: boolean }> => {
  return fetch(`${BASE_URL}/favorites`, {
    ...defaultConfig,
    method: "POST",
    body: JSON.stringify({ id: String(movieId)  }),
    credentials: "include",
  }).then(validateResponse<{ result: boolean }>);
};

// Удаление фильма из избранного
export const removeFavorite = async (movieId: string | number): Promise<{ result: boolean }> => {
  return fetch(`${BASE_URL}/favorites/${String(movieId)}`, {
    ...defaultConfig,
    method: "DELETE",
    credentials: "include",
  }).then(validateResponse<{ result: boolean }>);
};