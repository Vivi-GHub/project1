import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { fetchMovieById, clearCurrentMovie } from "../../app/slices/moviesSlice";
import RandomMovieBlock from "../../components/RandomMovieBlock/RandomMovieBlock";
import "./_moviePage.scss";
import { useAppDispatch, useAppSelector } from "../../app/hooks";

const MoviePage = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { currentMovie: movie } = useAppSelector((state) => state.movies);

  useEffect(() => {
    if (id) {
      dispatch(fetchMovieById(id));
    }
    return () => {
      dispatch(clearCurrentMovie());
    };
  }, [dispatch, id]);

  return (
    <div className="movie-page">
  <div className="moviePage__movie">
    <RandomMovieBlock
      movie={movie}
      onShowButtons={false}
    />
  </div>
  <div className="movie-page__info-block">
    <h2 className="movie-page__heading">О фильме</h2>
    <div className="movie-page__info-wrapper">
      <div className="movie-page__info">
        <div className="movie-page__first-column">
          <span className="movie-page__label">Язык оригинала</span>
          <span className="movie-page__dashed"></span>
        </div>
        <span className="movie-page__value">{movie?.language || "-"}</span>
      </div>
      <div className="movie-page__info">
        <div className="movie-page__first-column">
          <span className="movie-page__label">Бюджет</span>
          <span className="movie-page__dashed"></span>
        </div>
        <span className="movie-page__value">{movie?.budget || "-"}</span>
      </div>
      <div className="movie-page__info">
        <div className="movie-page__first-column">
          <span className="movie-page__label">Выручка</span>
          <span className="movie-page__dashed"></span>
        </div>
        <span className="movie-page__value">{movie?.revenue || "-"}</span>
      </div>
      <div className="movie-page__info">
        <div className="movie-page__first-column">
          <span className="movie-page__label">Режиссёр</span>
          <span className="movie-page__dashed"></span>
        </div>
        <span className="movie-page__value">{movie?.director || "-"}</span>
      </div>
      <div className="movie-page__info">
        <div className="movie-page__first-column">
          <span className="movie-page__label">Продакшн</span>
          <span className="movie-page__dashed"></span>
        </div>
        <span className="movie-page__value">{movie?.production || "-"}</span>
      </div>
      <div className="movie-page__info">
        <div className="movie-page__first-column">
          <span className="movie-page__label">Награды</span>
          <span className="movie-page__dashed"></span>
        </div>
        <span className="movie-page__value">{movie?.awardsSummary || "-"}</span>
      </div>
    </div>
  </div>
</div>
  );
};

export default MoviePage;