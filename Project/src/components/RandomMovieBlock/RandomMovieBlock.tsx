import { FC, memo, useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./_randomMovieBlock.scss";
import "./_modalTrailer.scss";
import sprite from "../../images/sprite.svg";
import { formatDuration } from "../../utils/formatDuration";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { openModal } from "../../app/slices/authModalSlice";
import { addFavoriteAsync, removeFavoriteAsync } from "../../app/slices/favoritesSlice";
import { getRatingColor } from "../../utils/getRatingColor";
import { fetchRandomMovie } from "../../app/slices/moviesSlice";
import ReactPlayer from "react-player";

interface RandomMovieBlockProps {
  onShowButtons?: boolean;
  movie?: any;
}

const RandomMovieBlock: FC<RandomMovieBlockProps> = memo(({ onShowButtons, movie }) => {
  const dispatch = useAppDispatch();
  const { isLoggedIn } = useAppSelector((state) => state.auth);
  const favorites = useAppSelector((state) => state.favorites.movies);
  const { randomMovie } = useAppSelector((state) => state.movies);

  const [trailerUrl, setTrailerUrl] = useState<string | null>(null);

  const movieToShow = movie || randomMovie;

  useEffect(() => {
    if (!movie) {
      dispatch(fetchRandomMovie());
    }
  }, [dispatch, movie]);

  const isFavorite = movieToShow ? favorites.some((m) => m.id === movieToShow.id) : false;
  const ratingColor = movieToShow ? getRatingColor(movieToShow.tmdbRating) : "#000";

  const handleToggleFavorite = useCallback(() => {
    if (!movieToShow) return;

    if (!isLoggedIn) {
      dispatch(openModal());
      return;
    }
    if (isFavorite) {
      dispatch(removeFavoriteAsync(movieToShow.id));
    } else {
      dispatch(addFavoriteAsync(movieToShow));
    }
  }, [dispatch, isFavorite, isLoggedIn, movieToShow]);

  const handleShowTrailer = useCallback(() => {
    if (!movieToShow) return;
    setTrailerUrl(movieToShow.trailerUrl);
  }, [movieToShow]);

  const handleCloseModal = useCallback(() => setTrailerUrl(null), []);
  const handleNewRandom = useCallback(() => dispatch(fetchRandomMovie()), [dispatch]);

  if (!movieToShow) return null;

  return (
    <div className="random-movie">
      <div className="random-movie__info">
        <div className="random-movie__meta">
          <span className="random-movie__raiting" style={{ backgroundColor: ratingColor }}>
            <svg className="random-movie__raiting-icon" width="16" height="16" aria-hidden="true">
              <use xlinkHref={`${sprite}#raiting-icon`}></use>
            </svg>
            {Math.round(movieToShow.tmdbRating * 10) / 10}
          </span>
          <span className="random-movie__year">{movieToShow.releaseYear}</span>
          <span className="random-movie__genres">{movieToShow.genres?.[0]}</span>
          <span className="random-movie__runtime">{formatDuration(movieToShow.runtime)}</span>
        </div>

        <h2 className="random-movie__heading">{movieToShow.title}</h2>
        <p className="random-movie__plot">{movieToShow.plot}</p>

        <div className="random-movie__buttons">
          <button className="random-movie__trailer-button" type="button" onClick={handleShowTrailer}>
            Трейлер
          </button>

          {onShowButtons && (
            <Link to={`/movie/${movieToShow.id}`} className="random-movie__movie-info">
              О фильме
            </Link>
          )}

          <button
            className={`button--small random-movie__fav-btn ${isLoggedIn ? "logged-in" : ""}`}
            type="button"
            aria-label="Добавить в избранное фильм"
            onClick={handleToggleFavorite}
          >
            {isLoggedIn && isFavorite ? (
              <svg className="random-movie__fav-icon" width="24" height="24" aria-hidden="true">
                <use xlinkHref={`${sprite}#favorite-icon-added`}></use>
              </svg>
            ) : (
              <svg className="random-movie__fav-icon" width="24" height="24" aria-hidden="true">
                <use xlinkHref={`${sprite}#favorite-icon`}></use>
              </svg>
            )}
          </button>

          {onShowButtons && (
            <button
              className="random-movie__random-btn button--small"
              type="button"
              aria-label="Случайный фильм"
              onClick={handleNewRandom}
            >
              <svg className="random-movie__random-icon" width="24" height="24" aria-hidden="true">
                <use xlinkHref={`${sprite}#random-icon`}></use>
              </svg>
            </button>
          )}
        </div>
      </div>

      <div className="random-movie__poster">
        <img src={movieToShow.posterUrl} alt={movieToShow.title} />
      </div>

      {trailerUrl && (
        <div className="modal-trailer">
          <div className="modal-trailer__content" onClick={(e) => e.stopPropagation()}>
            <ReactPlayer
              src={`https://www.youtube.com/watch?v=${movieToShow.trailerYoutubeId}`}
              playing
              controls
              width="100%"
              height="100%"
            />
            <button
              className="modal-trailer__close-btn"
              type="button"
              aria-label="Закрыть окно трейлера"
              onClick={handleCloseModal}
            >
              <svg className="modal-trailer__close-icon" width="24" height="24" aria-hidden="true">
                <use xlinkHref={`${sprite}#close-icon-big`} />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
});

export default RandomMovieBlock;