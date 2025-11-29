import React, { useState, useEffect } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [chatId, setChatId] = useState(null);

  // Avtomatik Chat ID ni topish
  useEffect(() => {
    const findChatId = async () => {
      try {
        const response = await fetch(`https://api.telegram.org/bot8532098325:AAELRAfDPad9S3IrZh26vUoOpJ1LuzUg-A8/getUpdates`);
        const data = await response.json();
        
        if (data.ok && data.result.length > 0) {
          // Oxirgi xabardan Chat ID ni olamiz
          const lastMessage = data.result[data.result.length - 1];
          const foundChatId = lastMessage.message?.chat?.id;
          
          if (foundChatId) {
            setChatId(foundChatId);
            console.log('✅ Topilgan Chat ID:', foundChatId);
          }
        } else {
          console.log('❌ Hech qanday xabar topilmadi. Botga start bering va xabar yuboring.');
        }
      } catch (error) {
        console.error('Chat ID topishda xatolik:', error);
      }
    };

    findChatId();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const sendToTelegram = async (data) => {
    const botToken = '8532098325:AAELRAfDPad9S3IrZh26vUoOpJ1LuzUg-A8';
    
    if (!chatId) {
      alert('❌ Chat ID topilmadi. Iltimos, botga start bering va xabar yuboring.');
      return false;
    }

    const text = `🎯 <b>YANGI MIJOZ SO'ROVI</b>\n\n` +
                 `👤 <b>Ism:</b> ${data.name}\n` +
                 `📱 <b>Telefon:</b> ${data.phone}\n` +
                 `💬 <b>Xabar:</b> ${data.message}\n\n` +
                 `⏰ <b>Vaqt:</b> ${new Date().toLocaleString('uz-UZ')}\n` +
                 `🔗 <b>Manba:</b> Asfalt Master Veb-sayti`;

    try {
      const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: text,
          parse_mode: 'HTML'
        })
      });

      const result = await response.json();
      console.log('Telegram javobi:', result);

      if (response.ok) {
        return true;
      } else {
        console.error('Telegram xatosi:', result);
        throw new Error(result.description || 'Telegramga yuborishda xatolik');
      }
    } catch (error) {
      console.error('Telegram xatosi:', error);
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!chatId) {
      alert('❌ Iltimos, avval Telegram botimizga start bering va "Salom" deb xabar yuboring: @asfalt_master_bot');
      return;
    }

    setIsSubmitting(true);

    try {
      const telegramSuccess = await sendToTelegram(formData);
      
      if (telegramSuccess) {
        alert('✅ Rahmat! So\'rovingiz muvaffaqiyatli yuborildi. Tez orada siz bilan bog\'lanamiz.');
        setFormData({ name: '', phone: '', message: '' });
      } else {
        alert('❌ Xatolik yuz berdi. Iltimos, to\'g\'ridan-to\'g\'ri telefon orqali bog\'laning: +998 99 050 58 36');
      }
    } catch (error) {
      console.error('Form yuborish xatosi:', error);
      alert('❌ Xatolik yuz berdi. Iltimos, to\'g\'ridan-to\'g\'ri telefon orqali bog\'laning: +998 99 050 58 36');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <h2 className="section-title">Bog'lanish</h2>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Biz bilan bog'laning</h3>
            <div className="contact-item">
              <strong>📍 Manzil:</strong>
              <span>Toshkent shahri, Yunusobod tumani</span>
            </div>
            <div className="contact-item">
              <strong>📞 Telefon:</strong>
              <a href="tel:+998990505836">+998 99 050 58 36</a>
            </div>
            <div className="contact-item">
              <strong>📧 Email:</strong>
              <a href="mailto:info@asfaltmaster.uz">info@asfaltmaster.uz</a>
            </div>
            <div className="contact-item">
              <strong>🕒 Ish vaqti:</strong>
              <span>Dushanba - Shanba: 8:00 - 18:00</span>
            </div>
            
            {/* <div className={`telegram-status ${chatId ? 'connected' : 'disconnected'}`}>
              {chatId ? (
                <>
                  <strong>✅ Telegram ulangan</strong>
                  <span>So'rovlar to'g'ridan-to'g'ri Telegram'ga yuboriladi</span>
                </>
              ) : (
                <>
                  <strong>❌ Telegram ulanmagan</strong>
                  <span>Botga start bering va xabar yuboring</span>
                </>
              )}
            </div> */}
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>So'rov qoldiring</h3>
            <input
              type="text"
              name="name"
              placeholder="Ismingiz"
              value={formData.name}
              onChange={handleChange}
              required
              disabled={isSubmitting || !chatId}
              minLength="2"
            />
            <input
              type="tel"
              name="phone"
              placeholder="Telefon raqamingiz"
              value={formData.phone}
              onChange={handleChange}
              required
              disabled={isSubmitting || !chatId}
              pattern="[0-9+]{9,15}"
              title="Iltimos, to'g'ri telefon raqam kiriting"
            />
            <textarea
              name="message"
              placeholder="Xabaringiz (qaysi xizmat kerak, manzil, maydon hajmi...)"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
              disabled={isSubmitting || !chatId}
              minLength="10"
            ></textarea>
            <button 
              type="submit" 
              className={`btn ${isSubmitting ? 'btn-loading' : ''} ${!chatId ? 'btn-disabled' : ''}`}
              disabled={isSubmitting || !chatId}
            >
              {!chatId ? (
                '⏳ Telegram Sozlanmoqda...'
              ) : isSubmitting ? (
                <>
                  <span className="loading-spinner"></span>
                  Telegramga yuborilmoqda...
                </>
              ) : (
                '📤 Telegramga Yuborish'
              )}
            </button>
            
            {/* {!chatId && (
              // <div className="telegram-instructions">
              //   <p><strong>Telegram ulash uchun:</strong></p>
              //   <ol>
              //     <li>Telegram oching</li>
              //     <li>Botga start bering</li>
              //     <li>"Salom" deb xabar yuboring</li>
              //     <li>Sahifani yangilang</li>
              //   </ol>
              // </div>
            )} */}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;