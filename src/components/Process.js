import React from 'react';

const Process = () => {
  const steps = [
    {
      number: '01',
      title: 'Maslahat va Baholash',
      description: 'Bepul konsultatsiya va loyiha narxini baholash'
    },
    {
      number: '02',
      title: 'Loyihalash',
      description: 'Ish rejasini tuzish va materiallarni tanlash'
    },
    {
      number: '03',
      title: 'Tayyorgarlik Ishlari',
      description: 'Ish maydonini tayyorlash va materiallarni yetkazish'
    },
    {
      number: '04',
      title: 'Asfalt Qo\'yish',
      description: 'Zamonaviy texnika yordamida asfalt qo\'yish'
    },
    {
      number: '05',
      title: 'Sifat Nazorati',
      description: 'Ishlar sifatini tekshirish va yakunlash'
    },
    {
      number: '06',
      title: 'Kafolat Berish',
      description: 'Bajarilgan ishlar uchun rasmiy kafolat'
    }
  ];

  return (
    <section id="process" className="process section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Ish Jarayonimiz</h2>
          <p className="section-subtitle">6 qadamda mukammal natija</p>
        </div>
        <div className="process-steps">
          {steps.map((step, index) => (
            <div key={index} className="process-step">
              <div className="step-number">{step.number}</div>
              <div className="step-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;