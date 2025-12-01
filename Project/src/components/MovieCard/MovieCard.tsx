import { FC, memo, useCallback, useState } from "react";
import { IMovie } from "../../models/Movie";
import "./_movieCard.scss";
import { Link } from "react-router-dom";
import { useAppDispatch } from "../../app/hooks";
import { removeFavoriteAsync } from "../../app/slices/favoritesSlice";
import sprite from "../../images/sprite.svg";

interface MovieCardProps {
  movie: IMovie;
  rank?: number;
  isFavoritePage?: boolean;
}

const MovieCard: FC<MovieCardProps> = memo(({ movie, rank, isFavoritePage }) => {
  const dispatch = useAppDispatch();
  const [hovered, setHovered] = useState(false);

  const handleRemove = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(removeFavoriteAsync(movie.id));
  }, [dispatch, movie.id]);

  return (
    <div
      className="movie-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {rank ? <div className="movie-card__rank">{rank}</div> : null}

      <Link to={`/movie/${movie.id}`}>
        {movie.posterUrl ? (
          <img
            width="224"
            height="336"
            src={movie.posterUrl}
            alt={movie.title}
            loading="lazy"
          />
        ) : (
          <div className="movie-card__placeholder">{movie.title}</div>
        )}
      </Link>

      {isFavoritePage && hovered && (
        <button
          className="movie-card__remove-btn"
          type="button"
          aria-label="Удалить"
          onClick={handleRemove}
        >
          <svg width="24" height="24" aria-hidden="true">
            <use xlinkHref={`${sprite}#close-icon-small`} />
          </svg>
        </button>
      )}
    </div>
  );
}
);

export default MovieCard;