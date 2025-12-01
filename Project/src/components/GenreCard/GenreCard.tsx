import { FC } from "react";
import { Link } from "react-router-dom";
import "./_genreCard.scss";
import { capitalize } from "../../utils/capitalize";

interface GenreCardProps {
  genre: string;
  posterUrl: string;
}

const GenreCard: FC<GenreCardProps> = ({ genre, posterUrl }) => {
  return (
    <Link to={`/genres/${genre}`} className="genre-card">
      <div className="genre-card__wrapper">
        <img
          src={posterUrl}
          alt={genre}
          loading="lazy" />
        <span className="genre-card__genre-name">{capitalize(genre)}</span>
      </div>
    </Link>
  );
};

export default GenreCard;