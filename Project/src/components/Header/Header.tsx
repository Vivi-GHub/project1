import "./_header.scss";
import sprite from "../../images/sprite.svg";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { openModal } from "../../app/slices/authModalSlice";
import { useState } from "react";
import Search from "../Search/Search"; // новый компонент

const Header = () => {
  const dispatch = useAppDispatch();
  const { isLoggedIn, user } = useAppSelector((state) => state.auth);

  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  return (
    <header className="header">
      <div className="container">
        <div className="header__content">
          {/* Лого */}
          <Link to="/" className="header__logo">
            <svg className="header__logo-icon" width="143" height="32" aria-hidden="true">
              <use xlinkHref={`${sprite}#logo-header`} />
            </svg>
          </Link>

          {/* Десктопное меню */}
          <div className="header__wrapper">
            <Link to="/" className="header__main">Главная</Link>
            <Link to="/genres" className="header__genres">Жанры</Link>

            {/* Десктопный поиск */}
            <Search isLoggedIn={isLoggedIn}/>
          </div>

          {/* Мобильные иконки */}
          <div className="header__mobile-icons-wrapper">
            <Link
              to="/genres"
              className="header__mobile-icon-link"
              aria-label="Жанры"
            >
              <svg className="header__mobile-icon" width="24" height="24" aria-hidden="true">
                <use xlinkHref={`${sprite}#genres-icon`} />
              </svg>
            </Link>

            {/* Кнопка поиска для мобильных */}
            <button
              className="header__mobile-icon-link"
              type="button"
              aria-label="Поиск"
              onClick={() => setIsMobileSearchOpen(true)}
            >
              <svg className="header__mobile-icon" width="24" height="24" aria-hidden="true">
                <use xlinkHref={`${sprite}#search-icon`} />
              </svg>
            </button>

            {isLoggedIn ? (
              <Link
                to="/my-account"
                className="header__mobile-icon-link"
                aria-label="Аккаунт"
              >
                <svg className="header__mobile-icon" width="24" height="24" aria-hidden="true">
                  <use xlinkHref={`${sprite}#user-icon`} />
                </svg>
              </Link>
            ) : (
              <button
                className="header__mobile-icon-link"
                type="button"
                aria-label="Мой аккаунт"
                onClick={() => dispatch(openModal())}
              >
                <svg className="header__mobile-icon" width="24" height="24" aria-hidden="true">
                  <use xlinkHref={`${sprite}#user-icon`} />
                </svg>
              </button>
            )}
          </div>

          {/* Авторизация и аккаунт */}
          {isLoggedIn ? (
            <Link to="/my-account" className="header__authorize">
              {user?.surname}
            </Link>
          ) : (
            <button
              className="header__authorize"
              type="button"
              onClick={() => dispatch(openModal())}
            >
              Войти
            </button>
          )}
        </div>
      </div>

      {/* Мобильный оверлей поиска */}
      {isMobileSearchOpen && (
        <Search
          isMobile
          isOpenMobile={isMobileSearchOpen}
          onCloseMobile={() => setIsMobileSearchOpen(false)}
        />
      )}
    </header>
  );
};

export default Header;