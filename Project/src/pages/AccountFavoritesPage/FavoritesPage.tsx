import MoviesList from "../../components/MoviesList/MoviesList";
import { useAppSelector } from "../../app/hooks";
import "./_favoritesPage.scss"

const FavoritesPage = () => {
  const favorites = useAppSelector((state) => state.favorites.movies);

  return (
    <div className="favorites-page">
      {favorites.length > 0 ? (
        <MoviesList movies={favorites} isFavoritePage />
      ) : (
        ""
      )}
    </div>
  );
};

export default FavoritesPage;