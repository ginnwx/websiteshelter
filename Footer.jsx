import React from 'react';
import './Footer.css';  
import logo from '../images/Group 4.png';  

function Footer() {
    return (
        <footer className="footer">
           
            <div className="footer-logo">
                <img src={logo} alt="PetFam Logo" className="footer-logo-img" />
            </div>

           
            <div className="footer-copy">
                <p>&copy; 2025 PetFam. Все права защищены.</p>
            </div>
        </footer>
    );
}

export default Footer;
