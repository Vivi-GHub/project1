import { useEffect, useState } from "react";
import { loginUser, registerUser } from "../../app/slices/authSlice";
import { closeModal } from "../../app/slices/authModalSlice";
import "./_authModal.scss";
import "./_form.scss";
import sprite from "../../images/sprite.svg";
import { useAppDispatch, useAppSelector } from "../../app/hooks";

const AuthModal = () => {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.authModal.isOpen);
  const [mode, setMode] = useState<"login" | "register">("login");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const [authError, setAuthError] = useState(false);
  const [registerError, setRegisterError] = useState(false);
  const [passwordMismatch, setPasswordMismatch] = useState(false);

  const [errors, setErrors] = useState({
    email: false,
    password: false,
    firstName: false,
    lastName: false,
    confirmPassword: false,
  });

  // Сброс всех данных при закрытии модального окна
  useEffect(() => {
    if (!isOpen) {
      setMode("login");
      setEmail("");
      setPassword("");
      setFirstName("");
      setLastName("");
      setConfirmPassword("");
      setShowSuccessModal(false);
      setAuthError(false);
      setRegisterError(false);
      setPasswordMismatch(false);
      setErrors({
        email: false,
        password: false,
        firstName: false,
        lastName: false,
        confirmPassword: false,
      });
    }
  }, [isOpen]);

  // Сброс формы при смене режима
  useEffect(() => {
    setEmail("");
    setPassword("");
    setFirstName("");
    setLastName("");
    setConfirmPassword("");
    setErrors({
      email: false,
      password: false,
      firstName: false,
      lastName: false,
      confirmPassword: false,
    });
    setAuthError(false);
    setRegisterError(false);
    setPasswordMismatch(false);
  }, [mode]);

  const handleChange = (field: keyof typeof errors, value: string) => {
    setAuthError(false);
    setRegisterError(false);
    setPasswordMismatch(false);
    setErrors((prev) => ({ ...prev, [field]: false }));

    switch (field) {
      case "email":
        setEmail(value);
        break;
      case "password":
        setPassword(value);
        break;
      case "firstName":
        setFirstName(value);
        break;
      case "lastName":
        setLastName(value);
        break;
      case "confirmPassword":
        setConfirmPassword(value);
        break;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors = {
      email: !email,
      password: !password,
      firstName: mode === "register" ? !firstName : false,
      lastName: mode === "register" ? !lastName : false,
      confirmPassword: mode === "register" ? !confirmPassword : false,
    };

    setErrors(newErrors);

    if (Object.values(newErrors).some(Boolean)) return;

    if (mode === "register" && password !== confirmPassword) {
      setPasswordMismatch(true);
      setErrors((prev) => ({
        ...prev,
        password: true,
        confirmPassword: true,
      }));
      return;
    }

    try {
      if (mode === "login") {
        const resultAction = await dispatch(loginUser({ email, password }));

        if (loginUser.rejected.match(resultAction)) {
          setAuthError(true);
          setErrors({
            ...errors,
            email: true,
            password: true,
          });
          return;
        }

        setAuthError(false);
        dispatch(closeModal());
      } else {

        const resultAction = await dispatch(
          registerUser({ email, password, name: firstName, surname: lastName })
        );

        if (registerUser.rejected.match(resultAction)) {
          setRegisterError(true);
          setErrors({ ...errors, email: true });
          return;
        }

        setShowSuccessModal(true);
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      {showSuccessModal ? (
        <div className="modal-overlay__content">
          <svg className="modal-overlay__logo-icon" width="157" height="35" aria-hidden="true">
            <use xlinkHref={`${sprite}#logo-header`}></use>
          </svg>
          <h2 className="modal-overlay__title">Регистрация завершена</h2>
          <p className="modal-overlay__text">Используйте вашу электронную почту для входа</p>
          <button
            className="modal-overlay__log-button"
            type="button"
            onClick={() => {
              setShowSuccessModal(false);
              setMode("login");
            }}
          >
            Войти
          </button>
          <button
            className="modal-overlay__close-button"
            type="button"
            aria-label="Закрыть"
            onClick={() => dispatch(closeModal())}
          >
            <svg className="modal-overlay__close-icon" width="24" height="24" aria-hidden="true">
              <use xlinkHref={`${sprite}#close-icon-big`}></use>
            </svg>
          </button>
        </div>
      ) : (
        <div className="modal-overlay__content">
          <svg
            className="modal-overlay__logo-icon"
            width={mode === "register" ? 132 : 157}
            height={mode === "register" ? 30 : 35}
            aria-hidden="true"
          >
            <use xlinkHref={`${sprite}#logo-header`}></use>
          </svg>

          {mode === "register" && <h2 className="modal-overlay__title">Регистрация</h2>}

          <form className="form" onSubmit={handleSubmit}>
            {/* Email */}
            <div className={`form__input-wrapper ${errors.email ? "input-error" : ""}`}>
              <input
                type="email"
                placeholder="Электронная почта"
                value={email}
                onChange={(e) => handleChange("email", e.target.value)}
              />
              <svg className="input-icon" width="24" height="24" aria-hidden="true">
                <use xlinkHref={`${sprite}#email-icon`}></use>
              </svg>
            </div>

            {/* Имя и фамилия */}
            {mode === "register" && (
              <>
                <div className={`form__input-wrapper ${errors.firstName ? "input-error" : ""}`}>
                  <input
                    type="text"
                    placeholder="Имя"
                    value={firstName}
                    onChange={(e) => handleChange("firstName", e.target.value)}
                  />
                  <svg className="input-icon" width="24" height="24" aria-hidden="true">
                    <use xlinkHref={`${sprite}#user-icon`}></use>
                  </svg>
                </div>
                <div className={`form__input-wrapper ${errors.lastName ? "input-error" : ""}`}>
                  <input
                    type="text"
                    placeholder="Фамилия"
                    value={lastName}
                    onChange={(e) => handleChange("lastName", e.target.value)}
                  />
                  <svg className="input-icon" width="24" height="24" aria-hidden="true">
                    <use xlinkHref={`${sprite}#user-icon`}></use>
                  </svg>
                </div>
              </>
            )}

            {/* Пароль */}
            <div className={`form__input-wrapper ${errors.password ? "input-error" : ""}`}>
              <input
                type="password"
                placeholder="Пароль"
                value={password}
                onChange={(e) => handleChange("password", e.target.value)}
              />
              <svg className="input-icon" width="24" height="24" aria-hidden="true">
                <use xlinkHref={`${sprite}#password-icon`}></use>
              </svg>
            </div>

            {/* Подтверждение пароля */}
            {mode === "register" && (
              <div className={`form__input-wrapper ${errors.confirmPassword ? "input-error" : ""}`}>
                <input
                  type="password"
                  placeholder="Подтвердите пароль"
                  value={confirmPassword}
                  onChange={(e) => handleChange("confirmPassword", e.target.value)}
                />
                <svg className="input-icon" width="24" height="24" aria-hidden="true">
                  <use xlinkHref={`${sprite}#password-icon`}></use>
                </svg>
              </div>
            )}

            {/* Сообщения об ошибке*/}
            {registerError ? (
              <p className="form__error-text">Этот пользователь уже зарегистрирован</p>
            ) : passwordMismatch ? (
              <p className="form__error-text">Пароли не совпадают</p>
            ) : authError ? (
              <p className="form__error-text">Неверный логин или пароль</p>
            ) : null}

            <div className="form__buttons">
              <button className="form__log-button" type="submit">
                {mode === "login" ? "Войти" : "Создать аккаунт"}
              </button>

              {mode === "login" ? (
                <button
                  className="form__registration-button"
                  type="button"
                  onClick={() => setMode("register")}
                >
                  Регистрация
                </button>
              ) : (
                <button
                  className="form__registration-button"
                  type="button"
                  onClick={() => setMode("login")}
                >
                  У меня есть пароль
                </button>
              )}
            </div>
          </form>

          <button
            className="modal-overlay__close-button"
            type="button"
            aria-label="Закрыть"
            onClick={() => dispatch(closeModal())}
          >
            <svg className="modal-overlay__close-icon" width="24" height="24" aria-hidden="true">
              <use xlinkHref={`${sprite}#close-icon-big`}></use>
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default AuthModal;
