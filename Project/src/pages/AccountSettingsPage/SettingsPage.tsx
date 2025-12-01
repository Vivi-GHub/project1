import { useAppSelector, useAppDispatch } from "../../app/hooks";
import { logoutUser } from "../../app/slices/authSlice";
import "./_settingsPage.scss";
import sprite from "../../images/sprite.svg";

const SettingsPage = () => {
  const { user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();

  return (
    <div className="settings-page">
      {user && (
        <>
          <div className="settings-page__user-info-wrapper">
            <div className="settings-page__user-info">
              <span className="settings-page__icon">
                {`${user.name[0]}${user.surname[0]}`.toUpperCase()}
              </span>
              <div className="settings-page__info-div">
                <span className="settings-page__span">Имя Фамилия</span>
                <span className="settings-page__user-info-span">{user.name} {user.surname}</span>
              </div>
            </div>

            <div className="settings-page__user-info">
              <span className="settings-page__icon settings-page__icon--email">
                <svg className="input-icon" width="24" height="24" aria-hidden="true">
                  <use xlinkHref={`${sprite}#email-icon`}></use>
                </svg>
              </span>
              <div className="settings-page__info-div">
                <span className="settings-page__span">Электронная почта</span>
                <span className="settings-page__user-info-span">{user.email}</span>
              </div>
            </div>
          </div>
          <button
            className="settings-page__logout"
            type="button"
            onClick={() => dispatch(logoutUser())}
          >
            Выйти из аккаунта
          </button>
        </>
      )}
    </div>
  );
};

export default SettingsPage;