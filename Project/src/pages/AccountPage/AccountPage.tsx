import { NavLink, Outlet } from "react-router-dom";
import sprite from "../../images/sprite.svg";
import "./_accountPage.scss";

const Account = () => {
  return (
    <div className="my-account">
      <h2 className="my-account__heading">Мой аккаунт</h2>

      <div className="my-account__links-wrapper">
        <NavLink
          to="favorites"
          className={({ isActive }) =>
            `my-account__link ${isActive ? "my-account__link--active" : ""}`
          }
        >
          <svg width="24" height="24" aria-hidden="true">
            <use xlinkHref={`${sprite}#favorite-icon`} />
          </svg>
           <span className="full-text">Избранные фильмы</span>
          <span className="short-text">Избранное</span>
        </NavLink>

        <NavLink
          to="settings"
          className={({ isActive }) =>
            `my-account__link ${isActive ? "my-account__link--active" : ""}`
          }
        >
          <svg width="24" height="24" aria-hidden="true">
            <use xlinkHref={`${sprite}#user-icon`} />
          </svg>
          <span className="full-text">Настройки аккаунта</span>
          <span className="short-text">Настройки</span>
        </NavLink>
      </div>

      <Outlet />
    </div>
  );
};

export default Account;