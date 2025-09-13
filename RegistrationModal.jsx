import { useState, useEffect } from 'react';
import './RegistrationModal.css';

const RegistrationModal = ({ isOpen, onClose, onRegister }) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    apiError: ''
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(false);
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);  // Для проверки авторизации

  // Проверка на наличие авторизации
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsUserLoggedIn(true);
    } else {
      setIsUserLoggedIn(false);
    }
  }, [isOpen]);  // Перепроверяем при каждом открытии модального окна

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    let valid = true;
    const newErrors = {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
      apiError: ''
    };

    if (!isLoginMode) {
      if (!formData.username.trim()) {
        newErrors.username = 'Имя пользователя обязательно';
        valid = false;
      } else if (formData.username.length < 3) {
        newErrors.username = 'Имя должно быть не менее 3 символов';
        valid = false;
      }

      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Подтвердите пароль';
        valid = false;
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Пароли не совпадают';
        valid = false;
      }
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email обязателен';
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Некорректный email';
      valid = false;
    }

    if (!formData.password) {
      newErrors.password = 'Пароль обязателен';
      valid = false;
    } else if (formData.password.length < 6) {
      newErrors.password = 'Пароль должен быть не менее 6 символов';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsUserLoggedIn(false);
    setFormData({
      username: '',
      email: '',
      password: '',
      confirmPassword: ''
    });
    setErrors({
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
      apiError: ''
    });
  };
  
  const handleLogin = async (e) => {
    e.preventDefault();

    setErrors({ ...errors, apiError: '' });

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email.trim(),
          password: formData.password
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Ошибка авторизации');
      }

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      // Обновляем состояние о том, что пользователь авторизован
      setIsUserLoggedIn(true);
      
      onRegister(data.token, data.user);
      onClose();

    } catch (error) {
      setErrors(prev => ({ ...prev, apiError: error.message }));
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    setErrors({ ...errors, apiError: '' });

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: formData.username.trim(),
          email: formData.email.trim(),
          password: formData.password
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Ошибка регистрации');
      }

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      // Обновляем состояние о том, что пользователь авторизован
      setIsUserLoggedIn(true);

      onRegister(data.token, data.user);
      onClose();

    } catch (error) {
      setErrors(prev => ({ ...prev, apiError: error.message }));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>×</button>
        <h2>{isLoginMode ? 'Вход' : 'Регистрация'}</h2>
        {isUserLoggedIn && (
  <button className="logout-button" onClick={handleLogout}>
    Выйти из аккаунта
  </button>
)}

        {/* Показать сообщение о том, что пользователь авторизован */}
        {isUserLoggedIn && !isLoginMode && <div className="api-error">Вы уже в аккаунте!</div>}
        
        {errors.apiError && <div className="api-error">{errors.apiError}</div>}

        <form onSubmit={isLoginMode ? handleLogin : handleRegister}>
          {!isLoginMode && (
            <div className="form-group">
              <label>Имя пользователя:</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
              />
              {errors.username && <span className="error">{errors.username}</span>}
            </div>
          )}

          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <span className="error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label>Пароль:</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && <span className="error">{errors.password}</span>}
          </div>

          {!isLoginMode && (
            <div className="form-group">
              <label>Подтвердите пароль:</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              {errors.confirmPassword && <span className="error">{errors.confirmPassword}</span>}
            </div>
          )}

          <button
            type="submit"
            className="register-button"
            disabled={isLoading || isUserLoggedIn}
          >
            {isLoading
              ? isLoginMode ? 'Вход...' : 'Регистрация...'
              : isLoginMode ? 'Войти' : 'Зарегистрироваться'}
          </button>
        </form>

        <p className="toggle-auth">
          {isLoginMode ? 'Нет аккаунта?' : 'Уже есть аккаунт?'}{' '}
          <span onClick={() => {
            if (isUserLoggedIn) return; // Не разрешать переключение в режим регистрации, если пользователь уже авторизован
            setIsLoginMode(!isLoginMode);
          }}>
            {isLoginMode ? 'Зарегистрироваться' : 'Войти'}
          </span>
        </p>
      </div>     
    </div>
  );
};

export default RegistrationModal;
