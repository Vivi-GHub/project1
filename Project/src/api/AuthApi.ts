import { BASE_URL, defaultConfig } from "./config";
import { validateResponse } from "./validateResponse";


export interface AuthInfo {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  surname: string;
}

export interface User {
  name: string;
  surname: string;
  email: string;
  favorites: string[];
}

// Логин
export const login = async (data: AuthInfo): Promise<User> => {
  await fetch(`${BASE_URL}/auth/login`, {
    ...defaultConfig,
    method: "POST",
    body: JSON.stringify(data),
    credentials: "include",
  }).then(validateResponse);

  return getProfile();
};

// Регистрация
export const register = async (data: RegisterData): Promise<void> => {
  await fetch(`${BASE_URL}/user`, {
    ...defaultConfig,
    method: "POST",
    body: JSON.stringify(data),
    credentials: "include",
  }).then(validateResponse);
};

// Логаут
export const logout = async (): Promise<void> => {
  return fetch(`${BASE_URL}/auth/logout`, {
    method: "GET",
    credentials: "include",
  }).then(validateResponse).then(() => undefined);
};

// Получение профиля
export const getProfile = async (): Promise<User> => {
  return fetch(`${BASE_URL}/profile`, {
    method: "GET",
    credentials: "include",
  }).then(validateResponse<User>);
};