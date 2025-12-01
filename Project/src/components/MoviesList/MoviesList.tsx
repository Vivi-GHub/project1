import { FC } from "react";
import { IMovie } from "../../models/Movie";
import MovieCard from "../MovieCard/MovieCard";
import "./_moviesList.scss"
import { memo } from "react"

interface MoviesListProps {
  movies: IMovie[];
  showRank?: boolean; // для топ-10
  showGenre?: boolean; // для страницы жанров
  isFavoritePage?: boolean;
}

const MoviesList: FC<MoviesListProps> = memo(
  ({ movies = [], showRank = false, isFavoritePage = false }) => {
    return (
      <div className="movies-list">
        {movies.map((movie, index) => (
          <div className="movies-list__card-wrapper" key={movie.id}>
            <MovieCard
              movie={movie}
              rank={showRank ? index + 1 : undefined}
              isFavoritePage={isFavoritePage}
            />
          </div>
        ))}
      </div>
    );
  }
);

export default MoviesList;