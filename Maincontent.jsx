import React, { useState, useEffect, useRef } from 'react';
import './MainContent.css';
import dogmain from '../images/dog 1.png';
import pawsImage from '../images/paws.png';
import CountUp from 'react-countup';
import carouselImage1 from '../images/4867005.jpg';
import carouselImage2 from '../images/8115113.jpg';
import carouselImage3 from '../images/1639722954_8-sobakovod-club-p-sobaki-chernaya-sobaka-shchenok-8.png';
import carouselImage4 from '../images/AQAOyeMEdVPVqEWDjRh82lPEfnG_yE2nhHw2gGGt7ysUvCAQ_pEiYNb4G1hFEEqOrNcx4YQHw4qZFgdlVJrx5zKPqIw.jpg';
import carouselImage5 from '../images/Чёрный-щенок.jpg';
import AbtUs from '../images/M9sCMXTNwmOITBjZcJ0k.jpg/'
import QRcode from '../images/frame.png'


import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const MainContent = () => {
  const mapRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [formErrors, setFormErrors] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPet, setSelectedPet] = useState(null);

  const pets = [
    { name: 'Барсик', type: 'Кошка', facts: 'Очень любит играть с мячиками и есть рыбу.', img: carouselImage1 },
    { name: 'Мурка', type: 'Кошка', facts: 'Прекрасная охотница за мышами и отличный компаньон.', img: carouselImage2 },
    { name: 'Шерлок', type: 'Собака', facts: 'Очень дружелюбный и любит детей. Идеальный друг для прогулок.', img: carouselImage3 },
    { name: 'Джек', type: 'Собака', facts: 'Обожает бегать в парке и играть с палками.', img: carouselImage4 },
    { name: 'Бобик', type: 'Собака', facts: 'Ласковый и добрый пес, отлично ладит с другими животными.', img: carouselImage5 },
  ];

  useEffect(() => {
    if (mapRef.current) return;

    const map = L.map('map', {
      center: [51.1544, 71.4402],
      zoom: 15,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    L.marker([51.1544, 71.4402]).addTo(map)
      .bindPopup("<b>Приют для животных</b><br>Улица Аккорган, 5в")
      .openPopup();

    mapRef.current = map;
  }, []);

  const handleNextImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % pets.length);
  };

  const handlePrevImage = () => {
    setCurrentImageIndex(
      (prevIndex) => (prevIndex - 1 + pets.length) % pets.length
    );
  };

  const openModal = (pet) => {
    setSelectedPet(pet);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedPet(null);
  };

 

  return (
    <div>
      <section
       className="hero-section" 
       id='home'
       style={{
        backgroundImage: `url(${pawsImage})`,
        backgroundPosition: 'center center',
        backgroundSize: 'contain', 
        backgroundRepeat: 'no-repeat',
      }}
      
      
      
       
      >
       <div className="content" id="content">
    <h1>Подарите своей семье <br /> нового пушистого друга</h1>
      <p>Откройте двери и сердца для животных, нуждающихся в доме, и они будут благодарны вам всю свою жизнь.</p>
      <a href="https://for-future.ru/7-reasons-adopt-pet" target="_blank" rel="website">
       <button className="explore-btn">Зачем брать из приюта?</button>
  </a>
</div>

        <div className="dog-image" id="dog-image">
          <img src={dogmain} alt="Dog Image" />
        </div>
        <div className="stats" id="stats">
          <div className="stat-item">
            <h2><CountUp start={0} end={544} duration={6} /></h2>
            <h5>Ищут дом</h5>
          </div>
          <div className="stat-item">
            <h2><CountUp start={0} end={756} duration={6} /></h2>
            <h5>Приютили в прошлом году</h5>
          </div>
          <div className="stat-item">
            <h2><CountUp start={0} end={422} duration={6} /></h2>
            <h5>Спасены</h5>
          </div>
        </div>
      </section>

      <section className="pets" id="pets">
        <h2>Питомцы, ищущие дом</h2>

        <div className="carousel">
          <div className="carousel-container">
            <button className="carousel-arrow left" onClick={handlePrevImage}>
              &lt;
            </button>
            <div className="carousel-image">
              <img
                src={pets[currentImageIndex].img}
                alt="Carousel"
                onClick={() => openModal(pets[currentImageIndex])}
              />
            </div>
            <button className="carousel-arrow right" onClick={handleNextImage}>
              &gt;
            </button>
          </div>
        </div>
      </section>

      {isModalOpen && selectedPet && (
        <div className="modal" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedPet.name}</h2>
            <p>{selectedPet.type}</p>
            <p>{selectedPet.facts}</p>
            <button onClick={closeModal}>Закрыть</button>
          </div>
        </div>
      )}

      <section className="support" id='support'> 
        <div className="containersup">
          <h2>Поддержите наш приют — дайте лапкам шанс на счастливую жизнь</h2>
          <p>
            В нашем приюте каждый день — это шанс для бездомных животных найти любящего хозяина.
            Мы приютили сотни животных, которые были в беде, и с вашей помощью можем помочь ещё больше.
            Поддержите наш приют: ваши пожертвования, волонтерская помощь и внимание к проблемам бездомных животных — это путь к лучшему будущему для наших пушистых друзей.
          </p>
        </div>
        <img src={QRcode} alt="QR код" />
      </section>

      <section className="Contacts" id="contacts">
        <h2>Контакты</h2>
        <p><strong>Телефон:</strong> +7 777 123 45 67</p>
        <p><strong>Адрес:</strong> Улица Аккорган, 5в, Коктал ж/м, Сарыарка район, Астана, 1 этаж</p>

        <div id="map" style={{ width: '100%', height: '400px' }}></div>

       
      </section>

      <section className="about-us" id="about-us">
        <div className="about-content">
          <h2>О нас</h2>
          <p>
            Мы — команда преданных своему делу волонтеров и профессионалов, работающих в приюте для животных. 
            Наша цель — дать шанс на новую жизнь бездомным питомцам, которые заслуживают любящий дом и заботу. 
            Мы открыли этот приют с миссией помочь животным, попавшим в сложные жизненные обстоятельства, и предоставить им шанс найти свою семью.
          </p>
          <p>
            Мы спасаем животных от улиц, предоставляем им необходимую медицинскую помощь, обучаем их базовым командам и помогаем найти их новые дома. 
            Наши сотрудники и волонтеры ежедневно работают над тем, чтобы дать каждому животному шанс на счастье в новой семье.
          </p>
          <div className="about-image">
            <img src={AbtUs} alt="Our Shelter" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default MainContent;
