import React, { useState, useEffect } from 'react';
import './NeededItems.css';

const NeededItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isAuthorized, setIsAuthorized] = useState(false);

  const checkAuth = () => {
    return !!localStorage.getItem('token');
  };

  const fetchItems = async () => {
    if (!checkAuth()) {
      setIsAuthorized(false);
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      
      const response = await fetch('http://localhost:5000/api/needed-items', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.status === 401) {
        localStorage.removeItem('token');
        setIsAuthorized(false);
        throw new Error('Требуется авторизация');
      }

      const data = await response.json();
      setItems(data);
      setIsAuthorized(true);
    } catch (err) {
      console.error('Ошибка:', err);
      setError(err.message);
      setIsAuthorized(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (checkAuth()) {
      setIsAuthorized(true);
    } else {
      setIsAuthorized(false);
    }
  }, []);

  if (loading) {
    return <div className="loading">Загрузка...</div>;
  }

  if (error) {
    return <div className="error">Ошибка: {error}</div>;
  }

  return (
    <div className="needed-items-container" id='needed-items-container'>
      <h2>Нужные вещи для приюта</h2>
      <p>Здесь вы можете увидеть список вещей, которые необходимы нашему приюту. Если вы хотите помочь, свяжитесь с нами!</p>

      <div className="load-button-container">
        <button onClick={fetchItems} className="load-button">
          Загрузить список нужных вещей
        </button>
      </div>

      {isAuthorized && (
  <div className="items-list">
    {items.length === 0 ? (
      <p>Нажмите на кнопу после регистрации/входа.</p>
    ) : (
      items.map(item => (
        <div key={item.item_id} className="item-card">
          <h3>{item.name}</h3>
          <p className="description">{item.description || 'Без описания'}</p>
          <p><strong>Нужно:</strong> {item.quantity_needed}</p>
          <p><strong>Получено:</strong> {item.quantity_received}</p>
        </div>
      ))
    )}
  </div>
)}


      {!isAuthorized && (
        <div className="authorization-message">
          <h3>Для доступа к данным необходима авторизация</h3>
        </div>
      )}
    </div>
  );
};

export default NeededItems;
