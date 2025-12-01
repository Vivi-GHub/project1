import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../../api/api";
import { AuthInfo, RegisterData, User } from "../../api/AuthApi";

interface AuthState {
  isLoggedIn: boolean;
  user: User | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  isLoggedIn: false,
  user: null,
  loading: false,
  error: null,
};

// Логин
export const loginUser = createAsyncThunk<User, AuthInfo, { rejectValue: string }>(
  "auth/loginUser",
  async (data, {rejectWithValue }) => {
    try {
      const user = await Api.Auth.login(data);
      return user;
    } catch (err: any) {
      return rejectWithValue(err.message || "Ошибка при входе");
    }
  }
);

// Регистрация
export const registerUser = createAsyncThunk<void, RegisterData, { rejectValue: string }>(
  "auth/registerUser",
  async (data, { rejectWithValue }) => {
    try {
      await Api.Auth.register(data);
    } catch (err: any) {
      return rejectWithValue(err.message || "Ошибка при регистрации");
    }
  }
);

// Проверка текущей сессии
export const fetchProfile = createAsyncThunk<User, void, { rejectValue: string }>(
  "auth/fetchProfile",
  async (_, { rejectWithValue }) => {
    try {
      return await Api.Auth.getProfile();
    } catch (err: any) {
      return rejectWithValue("Сессия не активна");
    }
  }
);

// Логаут
export const logoutUser = createAsyncThunk<void>(
  "auth/logoutUser",
  async () => {
    await Api.Auth.logout();
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Логин
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isLoggedIn = true;
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка при входе";
      })

      // Регистрация
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка при регистрации";
      })

      // Профиль
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.isLoggedIn = true;
        state.user = action.payload;
      })
      .addCase(fetchProfile.rejected, (state) => {
        state.isLoggedIn = false;
        state.user = null;
      })

      // Логаут
      .addCase(logoutUser.fulfilled, (state) => {
        state.isLoggedIn = false;
        state.user = null;
      });
  },
});

export default authSlice.reducer;