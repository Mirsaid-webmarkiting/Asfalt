import React from 'react';

const Advantages = () => {
  const advantages = [
    {
      icon: '💰',
      title: 'Raqobatbardosh Narxlar',
      description: 'Bozordagi eng raqobatbardosh narxlarni taklif qilamiz'
    },
    {
      icon: '⏱️',
      title: 'Qisqa Muddatlar',
      description: 'Loyihalarni belgilangan muddatlarda topshiramiz'
    },
    {
      icon: '🔧',
      title: 'Zamonaviy Texnika',
      description: 'Eng so\'ngi texnologiyalar va uskunalar'
    },
    {
      icon: '👨‍💼',
      title: 'Professional Jamoa',
      description: 'Tajribali mutaxassislar jamoasi'
    },
    {
      icon: '📄',
      title: 'Rasmiy Kafolat',
      description: 'Barcha ishlar uchun rasmiy kafolat'
    },
    {
      icon: '🔄',
      title: '24/7 Qo\'llab-quvvatlash',
      description: 'Istalgan vaqtda texnik yordam'
    }
  ];

  return (
    <section id="advantages" className="advantages section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Nega Bizni Tanlashadi?</h2>
          <p className="section-subtitle">Bizning asosiy afzalliklarimiz</p>
        </div>
        <div className="advantages-grid">
          {advantages.map((advantage, index) => (
            <div key={index} className="advantage-card">
              <div className="advantage-icon">{advantage.icon}</div>
              <h3>{advantage.title}</h3>
              <p>{advantage.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Advantages;