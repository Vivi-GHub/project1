import { memo, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { fetchTopMovies } from "../../app/slices/moviesSlice";
import MoviesList from "../MoviesList/MoviesList";
import MovieCard from "../MovieCard/MovieCard";

const TopMovies = memo(() => {
    const dispatch = useAppDispatch();
    const topMovies = useAppSelector((state) => state.movies.topMovies);

    useEffect(() => {
        dispatch(fetchTopMovies());
    }, [dispatch]);

    return(
        <div className="mainPage__top-list">
        <h2 className="mainPage__subtitle">Топ 10 фильмов</h2>

        {/* Десктопный список топ 10 */}
        <div className="mainPage__top-desktop">
            <MoviesList movies={topMovies} showRank={true} />
        </div>

        {/* Мобильный список топ 10 */}
        <div className="mainPage__top-mobile">
            {topMovies.map((movie, index) => (
                <div className="mainPage__top-mobile-item" key={movie.id}>
                    <MovieCard movie={movie} rank={index + 1} />
                </div>
            ))}
        </div>
    </div>
    )
})
export default TopMovies