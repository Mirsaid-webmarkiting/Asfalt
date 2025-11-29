import React from 'react';

const Services = () => {
  const services = [
    {
      icon: '🛣️',
      title: "Yo'l Asfaltlash",
      description: "Yangi yo'llarni qurish va mavjud yo'llarni asfaltlash. Zamonaviy texnika va yuqori sifatli materiallar.",
      features: ['Zamonaviy texnika', 'Yuqori sifat', 'Tezkor ish', '5cm standart qalinlik'],
      price: '500,000 so\'m/m²'
    },
    {
      icon: '🔧',
      title: "Asfalt Ta'mirlash",
      description: "Yoriqlarni tiklash va sirtni qayta ishlash. Chidamli materiallar bilan ishonchli ta'mirlash.",
      features: ['Chidamli materiallar', 'Uzoq muddat', 'Ishonchli', '3-5cm qalinlik'],
      price: '350,000 so\'m/m²'
    },
    {
      icon: '🚗',
      title: "Parkovka Qurilishi",
      description: "Avtomobillar uchun zamonaviy parkovka maydonchalari. Qulay va uzoq xizmat qiladigan yechimlar.",
      features: ['Zamonaviy dizayn', 'Qulaylik', 'Uzoq xizmat', '5-7cm qalinlik'],
      price: '450,000 so\'m/m²'
    },
    {
      icon: '🏟️',
      title: "Sport Maydonlari",
      description: "Tennis kortlari, futbol maydonlari va sport inshootlari. Professional standartlar asosida.",
      features: ['Professional standart', 'Xavfsizlik', 'Chidamlilik', '5-7cm qalinlik'],
      price: '550,000 so\'m/m²'
    },
    {
      icon: '🏘️',
      title: "Xusiy Loyihalar",
      description: "Shaxsiy uylar, korxonalar uchun asfalt ishlari. Individual yondashuv va sifat kafolati.",
      features: ['Individual yondashuv', 'Har qanday hajm', 'Sifat kafolati', '5cm qalinlik'],
      price: '500,000 so\'m/m²'
    },
    {
      icon: '📞',
      title: "Bepul Konsultatsiya",
      description: "Mutaxassislarimizdan bepul maslahat va narx taklifi. Loyihangiz uchun eng yaxshi yechim.",
      features: ['Bepul baholash', 'Professional maslahat', 'Tezkor javob', 'Ishonchli'],
      price: 'Bepul'
    }
  ];

  const formatPrice = (price) => {
    return price;
  };

  return (
    <section id="services" className="services section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Bizning Xizmatlar</h2>
          <p className="section-subtitle">Keng qamrovli asfalt qurilish xizmatlari</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-header">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
              </div>
              <p className="service-description">{service.description}</p>
              <div className="service-features">
                {service.features.map((feature, idx) => (
                  <span key={idx} className="feature-tag">✓ {feature}</span>
                ))}
              </div>
              <div className="service-footer">
                <div className="service-price">
                  {service.price === 'Bepul' ? (
                    <span className="free-price">{service.price}</span>
                  ) : (
                    <span className="paid-price">dan {service.price}</span>
                  )}
                </div>
                <div className="service-actions">
                  {service.price === 'Bepul' ? (
                    <a href="tel:+998990505836" className="service-btn">
                      📞 Qo'ng'iroq Qilish
                    </a>
                  ) : (
                    <>
                      <a href="#calculator" className="service-btn">
                        🧮 Hisoblash
                      </a>
                      <a href="tel:+998990505836" className="service-btn secondary">
                        💬 Buyurtma
                      </a>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;