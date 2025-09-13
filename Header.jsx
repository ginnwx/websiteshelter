import './Header.css';
import logo from '../images/Group 4.png';
import { useState } from 'react';
import RegistrationModal from './RegistrationModal';
import { FaBars, FaTimes } from 'react-icons/fa';


function Header() {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSuccessfulRegistration = (userData) => {
    console.log('User registered:', userData);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="navbar">
      <img src={logo} alt="PetFam Logo" className="logo" />
      
      <button 
        className="mobile-menu-btn" 
        onClick={toggleMobileMenu}
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
      </button>
      
      <nav>
        <ul className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
          <li><a href="#home" onClick={() => setIsMobileMenuOpen(false)}>Главная</a></li>
          <li><a href="#pets" onClick={() => setIsMobileMenuOpen(false)}>Питомцы</a></li> 
          <li><a href="#support" onClick={() => setIsMobileMenuOpen(false)}>Поддержать</a></li> 
          <li><a href="#contacts" onClick={() => setIsMobileMenuOpen(false)}>Контакты</a></li> 
          <li><a href="#about-us" onClick={() => setIsMobileMenuOpen(false)}>О нас</a></li> 
          <li><a href="#filters-panel" onClick={() => setIsMobileMenuOpen(false)}>Больше питомцев</a></li> 
          <li><a href="#needed-items-container" onClick={() => setIsMobileMenuOpen(false)}>Нужные вещи</a></li> 
          <li>
            <button 
              className="register-btn" 
              onClick={() => {
                setIsRegistrationOpen(true);
                setIsMobileMenuOpen(false);
              }}
            >
              Регистрация
            </button>
          </li>
        </ul>
      </nav>

      <RegistrationModal 
        isOpen={isRegistrationOpen} 
        onClose={() => setIsRegistrationOpen(false)}
        onRegister={handleSuccessfulRegistration}
      />
    </header>
  );
}

export default Header;