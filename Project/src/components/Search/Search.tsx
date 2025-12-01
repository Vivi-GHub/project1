import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import sprite from "../../images/sprite.svg";
import { searchMovie } from "../../api/MoviesApi";
import { IMovie } from "../../models/Movie";
import { formatDuration } from "../../utils/formatDuration";
import { getRatingColor } from "../../utils/getRatingColor";
import "./_search.scss";

interface SearchProps {
  isMobile?: boolean;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
  isLoggedIn?: boolean;
}

const Search = ({ isMobile = false, isOpenMobile = false, onCloseMobile, isLoggedIn = false }: SearchProps) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<IMovie[]>([]);
  const [isActive, setIsActive] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (query.trim().length < 2) {
        setResults([]);
        return;
      }
      try {
        const movies = await searchMovie(query);
        setResults(movies);
      } catch (err) {
        console.error("Ошибка поиска:", err);
        setResults([]);
      }
    };
    const timeout = setTimeout(fetchData, 300);
    return () => clearTimeout(timeout);
  }, [query]);

  const handleOverlayClick = () => {
    if (isMobile && isOpenMobile) {
      onCloseMobile?.();
    }
  };

  const handleClear = () => {
    setQuery("");
    setResults([]);
    setIsActive(false);
  };

  return (
    <>
      {isMobile && isOpenMobile && (
        <div className="search__overlay" onClick={handleOverlayClick}></div>
      )}

      <div
        ref={containerRef}
        className={`search ${isLoggedIn ? "search--logged-in" : ""} ${isMobile && isOpenMobile ? "search--mobile-overlay" : ""}`}
      >
        <input
          className="search__field"
          type="search"
          placeholder="Поиск"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsActive(true);
          }}
          onFocus={() => setIsActive(true)}
        />

        <svg className="search__search-icon" width="24" height="24" aria-hidden="true">
          <use xlinkHref={`${sprite}#search-icon`} />
        </svg>

        {query && (
          <button
            type="button"
            className="search__clear"
            onClick={handleClear}
            aria-label="Очистить поиск"
          >
            <svg className="search__close-icon" width="24" height="24" aria-hidden="true">
              <use xlinkHref={`${sprite}#close-icon-small`} />
            </svg>
          </button>
        )}

        {isActive && results.length > 0 && (
          <div className="search__dropdown">
            <ul className="search__list">
              {results.map((movie) => (
                <li className="search__list-item" key={movie.id}>
                  <Link
                    to={`/movie/${movie.id}`}
                    className="search__movie-link"
                    onClick={() => {
                      setIsActive(false);
                      if (isMobile) onCloseMobile?.();
                    }}
                  >
                    <img src={movie.posterUrl} alt={movie.title} loading="lazy" />
                    <div className="search__dropdown-movie-info">
                      <div className="search__dropdown-movie-details">
                        <span
                          className="search__dropdown-movie-raiting"
                          style={{ backgroundColor: getRatingColor(movie.tmdbRating) }}
                        >
                          <svg width="10" height="10" aria-hidden="true">
                            <use xlinkHref={`${sprite}#raiting-icon`} />
                          </svg>
                          {Math.round(movie.tmdbRating * 10) / 10}
                        </span>
                        <span>{movie.releaseYear}</span>
                        <span>{movie.genres[0]}</span>
                        <span>{formatDuration(movie.runtime)}</span>
                      </div>
                      <span className="search__dropdown-movie-title">{movie.title}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  );
};

export default Search;