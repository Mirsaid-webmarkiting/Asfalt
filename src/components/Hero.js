import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="hero-overlay"></div>
      </div>
      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">10+ Yillik Tajriba</div>
          <h1 className="hero-title">
            Toshkentda <span className="highlight">Professional</span> Asfalt Ishlari
          </h1>
          <p className="hero-description">
            Zamonaviy texnologiyalar, yuqori sifatli materiallar va 10 yildan ortiq tajriba. 
            Yo'llaringizni ishonchli qo'llarga topshiring.
          </p>
          <div className="hero-buttons">
            <a href="tel:+998901234567" className="btn btn-primary">
              <span className="btn-icon">📞</span>
              Bepul Konsultatsiya
            </a>
            <a href="#projects" className="btn btn-secondary">
              <span className="btn-icon">🏗️</span>
              Loyihalarimiz
            </a>
          </div>
          
          <div className="hero-features">
            <div className="feature">
              <div className="feature-icon">✅</div>
              <span>Bepul Baholash</span>
            </div>
            <div className="feature">
              <div className="feature-icon">⚡</div>
              <span>Tezkor Ish</span>
            </div>
            <div className="feature">
              <div className="feature-icon">🏆</div>
              <span>Kafolat</span>
            </div>
            <div className="feature">
              <div className="feature-icon">💎</div>
              <span>Yuqori Sifat</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;