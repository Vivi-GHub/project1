import RandomMovieBlock from "../../components/RandomMovieBlock/RandomMovieBlock";
import TopMovies from "../../components/TopMovies/TopMovies";
import "./_mainPage.scss";


const MainPage = () => {
  return (
    <div className="mainPage">
      <div className="mainPage__random-movie">
        <RandomMovieBlock onShowButtons={true} />
      </div>
      <TopMovies/>
    </div>
  );
};

export default MainPage;