import { FC } from "react";
import "./_footer.scss";
import sprite from "../../images/sprite.svg";

const Footer: FC = () => {
  return (
    <footer className="footer">
      <div className="container footer__container">
        <div className="footer__content">
          <a className="footer__social-link" href="https://skillbox.ru/" target="_blank" rel="noopener noreferrer">
            <svg className="footer__icon" width="36" height="36" aria-hidden="true">
              <use xlinkHref={`${sprite}#vk-icon`}></use>
            </svg>
          </a>
          <a className="footer__social-link" href="https://skillbox.ru/" target="_blank" rel="noopener noreferrer">
            <svg className="footer__icon" width="36" height="36" aria-hidden="true">
              <use xlinkHref={`${sprite}#youtube-icon`}></use>
            </svg>
          </a>
          <a className="footer__social-link" href="https://skillbox.ru/" target="_blank" rel="noopener noreferrer">
            <svg className="footer__icon" width="36" height="36" aria-hidden="true">
              <use xlinkHref={`${sprite}#ok-icon`}></use>
            </svg>
          </a>
          <a className="footer__social-link" href="https://skillbox.ru/" target="_blank" rel="noopener noreferrer">
            <svg className="footer__icon" width="36" height="36" aria-hidden="true">
              <use xlinkHref={`${sprite}#tg-icon`}></use>
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;