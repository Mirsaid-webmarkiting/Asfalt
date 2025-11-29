import React from 'react';
// CSS importini OLIB TASHLANG

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Asfalt Master</h3>
            <p>Toshkentda professional asfalt ishlari. 10 yillik tajriba, zamonaviy texnologiyalar.</p>
          </div>
          
          <div className="footer-section">
            <h4>Xizmatlar</h4>
            <a href="#services">Yo'l asfaltlash</a>
            <a href="#services">Asfalt ta'mirlash</a>
            <a href="#services">Parkovka qurilishi</a>
          </div>
          
          <div className="footer-section">
            <h4>Aloqa</h4>
            <a href="tel:+998990505836">+998 99 050 58 36</a>
            <a href="mailto:info@asfaltmaster.uz">info@asfaltmaster.uz</a>
            <span>Toshkent, Yunusobod</span>
          </div>
          
          <div className="footer-section">
            <h4>Ish vaqti</h4>
            <span>Dushanba - Shanba</span>
            <span>8:00 - 18:00</span>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Asfalt Master. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;