import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import MoviesList from "../../components/MoviesList/MoviesList";
import { fetchMovies } from "../../app/slices/moviesSlice";
import { capitalize } from "../../utils/capitalize";
import sprite from "../../images/sprite.svg";
import "./_genrePage.scss";
import { useAppDispatch, useAppSelector } from "../../app/hooks";

const GenrePage = () => {
  const { genreName } = useParams();
  const dispatch = useAppDispatch();
  const { movies } = useAppSelector((state) => state.movies);

  const [filteredMovies, setFilteredMovies] = useState(movies);
  const [visibleCount, setVisibleCount] = useState(0);

  // Определяем начальное кол-во видимых фильмов в зависимости от ширины экрана
  useEffect(() => {
    const isMobile = window.innerWidth <= 767.98;
    setVisibleCount(isMobile ? 5 : 15);
  }, []);

  // Фильтруем фильмы по жанру
  useEffect(() => {
    if (movies.length === 0) dispatch(fetchMovies());

    if (genreName) {
      const filtered = movies.filter((m) =>
        m.genres.some((g) => g.toLowerCase() === genreName.toLowerCase())
      );
      setFilteredMovies(filtered);
    }
  }, [genreName, movies, dispatch]);

  const handleShowMore = () => {
    const isMobile = window.innerWidth <= 767.98;
    setVisibleCount((prev) => prev + (isMobile ? 5 : 10));
  };

  return (
    <div className="genre-page">
      <Link to="/genres">
        <h2 className="genre-page__heading">
          <svg className="genre-page__back-icon" width="40" height="40" aria-hidden="true">
            <use xlinkHref={`${sprite}#back-icon`} />
          </svg>
          {capitalize(genreName || "")}
        </h2>
      </Link>

      <div className="genre-page__movies-wrapper">
        <MoviesList movies={filteredMovies.slice(0, visibleCount)} />
      </div>

      {visibleCount < filteredMovies.length && (
        <button
          className="genre-page__show-more-button"
          type="button"
          onClick={handleShowMore}>
          Показать ещё
        </button>
      )}
    </div>
  );
};

export default GenrePage;
