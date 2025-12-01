import { useEffect, useState } from "react";
import Api from "../../api/api";
import GenreCard from "../../components/GenreCard/GenreCard";
import "./_genresPage.scss";

interface GenreWithPoster {
  genre: string;
  posterUrl: string;
}

const GenresPage = () => {
  const [genres, setGenres] = useState<GenreWithPoster[]>([]);

  useEffect(() => {
    const fetchGenres = async () => {
      const movies = await Api.Movies.getMovies();

      // Получаем массив всех жанров с повторениями
      const allGenresWithDuplicates = movies.flatMap((m) => m.genres);

      // Фильтруем уникальные жанры
      const uniqueGenres: string[] = [];
      allGenresWithDuplicates.forEach((genre) => {
        if (!uniqueGenres.includes(genre)) {
          uniqueGenres.push(genre);
        }
      });

      // Для каждого жанра выбираем случайный фильм и его постер
      const genresWithPosters: GenreWithPoster[] = uniqueGenres.map((genre) => {
        const moviesOfGenre = movies.filter((m) => m.genres.includes(genre));
        const randomMovie = moviesOfGenre[Math.floor(Math.random() * moviesOfGenre.length)];
        return {
          genre,
          posterUrl: randomMovie?.posterUrl || "",
        };
      });

      setGenres(genresWithPosters);
    };

    fetchGenres();
  }, []);

  return (
    <div className="genres-page">
      <h2 className="genres-page__heading">Жанры фильмов</h2>
      <div className="genres-page__genres-list">
        {genres.map((g) => (
          <GenreCard key={g.genre} genre={g.genre} posterUrl={g.posterUrl} />
        ))}
      </div>
    </div>
  );
};

export default GenresPage;