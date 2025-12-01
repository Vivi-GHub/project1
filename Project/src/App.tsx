import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { FC, lazy, Suspense, useEffect } from "react";
import { fetchProfile } from "./app/slices/authSlice";
import { useAppDispatch, useAppSelector } from "./app/hooks";
import { fetchFavorites } from "./app/slices/favoritesSlice";
import AuthModal from "./components/AuthModal/AuthModal";

const LazyLayout = lazy(() => import("./components/Layout/Layout"));
const LazyMainPage = lazy(() => import("./pages/MainPage/MainPage"));
const LazyGenresPage = lazy(() => import("./pages/GenresPage/GenresPage"));
const LazyGenrePage = lazy(() => import("./pages/GenrePage/GenrePage"));
const LazyMoviePage = lazy(() => import("./pages/MoviePage/MoviePage"));
const LazyAccountPage = lazy(() => import("./pages/AccountPage/AccountPage"));
const LazyFavoritesPage = lazy(() => import("./pages/AccountFavoritesPage/FavoritesPage"));
const LazySettingsPage = lazy(() => import("./pages/AccountSettingsPage/SettingsPage"));

const App: FC=()=>{
  const dispatch = useAppDispatch();
  const isLoggedIn = useAppSelector(state => state.auth.isLoggedIn);

  // Проверяем текущую сессию при монтировании
  useEffect(() => {
    dispatch(fetchProfile());
  }, [dispatch]);

  // Загружаем избранное, когда пользователь авторизован
  useEffect(() => {
    if (isLoggedIn) {
      dispatch(fetchFavorites());
    }
  }, [dispatch, isLoggedIn]);

  return (
    <BrowserRouter>
      <Suspense fallback={<div>Загрузка...</div>}>
        <Routes>
          <Route path="/" element={<LazyLayout />}>
            <Route index element={<LazyMainPage />} />
            <Route path="genres" element={<LazyGenresPage />} />
            <Route path="genres/:genreName" element={<LazyGenrePage />} />
            <Route path="movie/:id" element={<LazyMoviePage />} />
            <Route path="my-account" element={<LazyAccountPage />}>
              <Route index element={<Navigate to="favorites" replace />} />
              <Route path="favorites" element={<LazyFavoritesPage />} />
              <Route path="settings" element={<LazySettingsPage />} />
            </Route>
          </Route>
        </Routes>
        <AuthModal />
      </Suspense>
    </BrowserRouter>
  );
}

export default App;