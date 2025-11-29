import React, { useState } from 'react';

const Calculator = () => {
  const [calculations, setCalculations] = useState({
    area: '',
    thickness: '5',
    serviceType: 'asfalt',
    totalPrice: 0,
    materialPrice: 0,
    workPrice: 0
  });

  // Narxlar (so'm/m²) - Services bilan bir xil
  const prices = {
    asfalt: {
      material: 400000, // 400,000 so'm
      work: 100000,     // 100,000 so'm
      total: 500000     // 500,000 so'm
    },
    repair: {
      material: 250000, // 250,000 so'm
      work: 100000,     // 100,000 so'm
      total: 350000     // 350,000 so'm
    },
    parking: {
      material: 350000, // 350,000 so'm
      work: 100000,     // 100,000 so'm
      total: 450000     // 450,000 so'm
    },
    sport: {
      material: 450000, // 450,000 so'm
      work: 100000,     // 100,000 so'm
      total: 550000     // 550,000 so'm
    },
    private: {
      material: 400000, // 400,000 so'm
      work: 100000,     // 100,000 so'm
      total: 500000     // 500,000 so'm
    }
  };

  const calculatePrice = () => {
    const area = parseFloat(calculations.area) || 0;
    const thickness = parseFloat(calculations.thickness) || 5;
    const service = calculations.serviceType;
    
    if (area <= 0) {
      setCalculations(prev => ({
        ...prev,
        totalPrice: 0,
        materialPrice: 0,
        workPrice: 0
      }));
      return;
    }

    const basePrice = prices[service];
    const thicknessMultiplier = thickness / 5; // 5cm asosiy qalinlik

    const materialPrice = basePrice.material * area * thicknessMultiplier;
    const workPrice = basePrice.work * area;
    const totalPrice = materialPrice + workPrice;

    setCalculations(prev => ({
      ...prev,
      totalPrice: Math.round(totalPrice),
      materialPrice: Math.round(materialPrice),
      workPrice: Math.round(workPrice)
    }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCalculations(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleServiceChange = (serviceType) => {
    setCalculations(prev => ({
      ...prev,
      serviceType
    }));
  };

  // Har safar o'zgarishda hisobla
  React.useEffect(() => {
    calculatePrice();
  }, [calculations.area, calculations.thickness, calculations.serviceType]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('uz-UZ').format(price);
  };

  const getServiceName = (type) => {
    const names = {
      asfalt: "🛣️ Yo'l Asfaltlash",
      repair: "🔧 Ta'mirlash",
      parking: "🚗 Parkovka",
      sport: "🏟️ Sport Maydoni",
      private: "🏘️ Xusiy Loyihalar"
    };
    return names[type];
  };

  return (
    <section id="calculator" className="calculator section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Narx Kalkulyatori</h2>
          <p className="section-subtitle">Asfalt ishlari narxini tezda hisoblang</p>
        </div>

        <div className="calculator-content">
          <div className="calculator-form">
            <div className="form-group">
              <label className="form-label">Xizmat Turi</label>
              <div className="service-buttons">
                <button
                  type="button"
                  className={`service-btn ${calculations.serviceType === 'asfalt' ? 'active' : ''}`}
                  onClick={() => handleServiceChange('asfalt')}
                >
                  🛣️ Yo'l Asfaltlash
                </button>
                <button
                  type="button"
                  className={`service-btn ${calculations.serviceType === 'repair' ? 'active' : ''}`}
                  onClick={() => handleServiceChange('repair')}
                >
                  🔧 Ta'mirlash
                </button>
                <button
                  type="button"
                  className={`service-btn ${calculations.serviceType === 'parking' ? 'active' : ''}`}
                  onClick={() => handleServiceChange('parking')}
                >
                  🚗 Parkovka
                </button>
                <button
                  type="button"
                  className={`service-btn ${calculations.serviceType === 'sport' ? 'active' : ''}`}
                  onClick={() => handleServiceChange('sport')}
                >
                  🏟️ Sport Maydoni
                </button>
                <button
                  type="button"
                  className={`service-btn ${calculations.serviceType === 'private' ? 'active' : ''}`}
                  onClick={() => handleServiceChange('private')}
                >
                  🏘️ Xusiy Loyihalar
                </button>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="area">
                  Maydon Hajmi (m²)
                </label>
                <input
                  type="number"
                  id="area"
                  name="area"
                  value={calculations.area}
                  onChange={handleInputChange}
                  placeholder="Masalan: 100"
                  min="1"
                  className="form-input"
                />
                <div className="form-hint">
                  Kichik maydonlar (50 m² gacha) minimal narxda hisoblanadi
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="thickness">
                  Asfalt Qalinligi (cm)
                </label>
                <select
                  id="thickness"
                  name="thickness"
                  value={calculations.thickness}
                  onChange={handleInputChange}
                  className="form-select"
                >
                  <option value="3">3 cm (Yengil)</option>
                  <option value="5">5 cm (Standart)</option>
                  <option value="7">7 cm (Mustahkam)</option>
                  <option value="10">10 cm (Og'ir transport)</option>
                </select>
                <div className="form-hint">
                  Qalinlik material narxiga ta'sir qiladi
                </div>
              </div>
            </div>

            {/* Narx ko'rsatkichlari */}
            <div className="price-indicators">
              <div className="price-item">
                <span className="price-label">Material Narxi:</span>
                <span className="price-value">{formatPrice(calculations.materialPrice)} so'm</span>
              </div>
              <div className="price-item">
                <span className="price-label">Ishchi Kuchi:</span>
                <span className="price-value">{formatPrice(calculations.workPrice)} so'm</span>
              </div>
              <div className="price-item total">
                <span className="price-label">Jami Narx:</span>
                <span className="price-value">{formatPrice(calculations.totalPrice)} so'm</span>
              </div>
            </div>

            {/* Tavsiyalar */}
            <div className="calculator-tips">
              <h4>💡 Tavsiyalar:</h4>
              <ul>
                <li><strong>Yo'l asfaltlash:</strong> 5cm qalinlik, {formatPrice(prices.asfalt.total)} so'm/m²</li>
                <li><strong>Ta'mirlash:</strong> 3-5cm qalinlik, {formatPrice(prices.repair.total)} so'm/m²</li>
                <li><strong>Parkovka:</strong> 5-7cm qalinlik, {formatPrice(prices.parking.total)} so'm/m²</li>
                <li><strong>Sport maydoni:</strong> 5-7cm qalinlik, {formatPrice(prices.sport.total)} so'm/m²</li>
                <li><strong>Xusuy loyihalar:</strong> 5cm qalinlik, {formatPrice(prices.private.total)} so'm/m²</li>
              </ul>
            </div>
          </div>

          <div className="calculator-result">
            <div className="result-card">
              <div className="result-header">
                <h3>Hisob Natijasi</h3>
                <div className="result-badge">
                  {getServiceName(calculations.serviceType)}
                </div>
              </div>

              <div className="result-details">
                <div className="result-item">
                  <span>Maydon:</span>
                  <strong>{calculations.area || 0} m²</strong>
                </div>
                <div className="result-item">
                  <span>Qalinlik:</span>
                  <strong>{calculations.thickness} cm</strong>
                </div>
                <div className="result-item">
                  <span>Material narxi:</span>
                  <strong>{formatPrice(prices[calculations.serviceType].material)} so'm/m²</strong>
                </div>
                <div className="result-item">
                  <span>Ishchi kuchi:</span>
                  <strong>{formatPrice(prices[calculations.serviceType].work)} so'm/m²</strong>
                </div>
                <div className="result-item">
                  <span>Birlik narxi:</span>
                  <strong>{formatPrice(prices[calculations.serviceType].total)} so'm/m²</strong>
                </div>
              </div>

              <div className="result-total">
                <div className="total-amount">
                  {formatPrice(calculations.totalPrice)} so'm
                </div>
                <div className="total-label">Taxminiy Jami Narx</div>
              </div>

              <div className="result-actions">
                <a href="#contact" className="btn btn-primary">
                  📞 Batafsil Maslahat
                </a>
                <a href="tel:+998990505836" className="btn btn-secondary">
                  💬 Tezkor Hisob
                </a>
              </div>

              <div className="result-note">
                <p>⚠️ <strong>Eslatma:</strong> Bu taxminiy narx. Aniq narx mutaxassis kelib ko'rgandan keyin belgilanadi. Kichik maydonlar uchun minimal narx qo'llaniladi.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Calculator;