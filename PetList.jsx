import React, { useState, useEffect } from 'react';
import './PetList.css';
import RegistrationModal from './RegistrationModal';

const PetList = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [filters, setFilters] = useState({
    type: null,
    status: null,
    age: null,
    health: null,
    gender: null
  });
  const [showInfo, setShowInfo] = useState(false);

  const checkAuth = () => {
    return !!localStorage.getItem('token');
  };

  const fetchPets = async () => {
    if (!checkAuth()) {
      setShowModal(true);
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const params = new URLSearchParams();

      Object.entries(filters).forEach(([key, value]) => {
        if (value !== null && value !== '') {
          params.append(key, value);
        }
      });

      const response = await fetch(`http://localhost:5000/api/pets?${params.toString()}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        if (response.status === 401) {
          localStorage.removeItem('token');
          setShowModal(true);
        }
        throw new Error('Ошибка загрузки');
      }

      const data = await response.json();
      setPets(data);
    } catch (error) {
      console.error('Ошибка:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (checkAuth()) {
      fetchPets();
    }
  }, [filters]);

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value === prev[filterName] ? null : value
    }));
  };

  const resetFilters = () => {
    setFilters({
      type: null,
      status: null,
      age: null,
      health: null,
      gender: null
    });
  };

  const formatAge = (age) => {
    if (age === 1) return '1 год';
    if (age >= 2 && age <= 4) return `${age} года`;
    return `${age} лет`;
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const handleRegisterSuccess = () => {
    setShowModal(false);
    fetchPets();
  };

  return (
    <div className="pet-list-container">
      <h1>Больше наших питомцев</h1>
      <p className="pet-subtitle">
        Познакомьтесь с нашими замечательными питомцами — каждый из них ждёт любящего дома. 
        Используйте фильтры, чтобы найти того самого пушистого друга!
      </p>

      <div className="info-tooltip-container">
        <span
          className="info-tooltip"
          onClick={() => setShowInfo(!showInfo)}
        >
          ❓ Для просмотра данных зарегистрируйтесь
        </span>

        {showInfo && (
          <div className="info-tooltip-content">
            Для того, чтобы увидеть список питомцев и взаимодействовать с ними,
            необходимо зарегистрироваться или войти в систему.
          </div>
        )}
      </div>

      {showModal && (
        <RegistrationModal
          isOpen={showModal}
          onClose={closeModal}
          onRegister={handleRegisterSuccess}
        />
      )}

      <div className="filters-panel" id='filters-panel'>
        <div className="filter-group">
          <label>Тип:</label>
          <select 
            value={filters.type || ''}
            onChange={(e) => handleFilterChange('type', e.target.value || null)}
          >
            <option value="">Все</option>
            <option value="Кошка">Кошка</option>
            <option value="Собака">Собака</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Статус:</label>
          <select 
            value={filters.status || ''}
            onChange={(e) => handleFilterChange('status', e.target.value || null)}
          >
            <option value="">Все</option>
            <option value="В поиске">В поиске</option>
            <option value="Забронировано">Забронировано</option>
            <option value="Принято в дом">Принято в дом</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Возраст:</label>
          <select 
            value={filters.age || ''}
            onChange={(e) => handleFilterChange('age', e.target.value || null)}
          >
            <option value="">Все</option>
            {[1, 2, 3, 4, 5, 6, 7].map(age => (
              <option key={age} value={age}>{age}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Здоровье:</label>
          <select 
            value={filters.health || ''}
            onChange={(e) => handleFilterChange('health', e.target.value || null)}
          >
            <option value="">Все</option>
            <option value="Здоров">Здоров</option>
            <option value="Необходима операция">Необходима операция</option>
            <option value="Восстанавливается после травмы">Восстанавливается после травмы</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Пол:</label>
          <select 
            value={filters.gender || ''}
            onChange={(e) => handleFilterChange('gender', e.target.value || null)}
          >
            <option value="">Все</option>
            <option value="Мужской">Мужской</option>
            <option value="Женский">Женский</option>
          </select>
        </div>

        <button onClick={resetFilters} className="reset-button">Сбросить фильтры</button>
      </div>

      {loading ? (
        <div className="loading">Загрузка...</div>
      ) : pets.length > 0 ? (
        <table className="pet-table">
          <thead>
            <tr>
              <th>Имя</th>
              <th>Тип</th>
              <th>Возраст</th>
              <th>Пол</th>
              <th>Статус</th>
              <th>Здоровье</th>
              <th>Описание</th>
            </tr>
          </thead>
          <tbody>
            {pets.map(pet => (
              <tr key={pet.id}>
                <td>{pet.name}</td>
                <td>{pet.type}</td>
                <td>{formatAge(pet.age)}</td>
                <td>{pet.gender}</td>
                <td>{pet.status}</td>
                <td>{pet.health}</td>
                <td>{pet.facts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="no-results">
          <p>😿 Питомцев по выбранным фильтрам не найдено</p>
        </div>
      )}
    </div>
  );
};

export default PetList;