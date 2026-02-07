import React from 'react';
import '../styles/consultation.css';

const Consultation = () => {
  return (
    <section className="consult-section" dir="rtl">
      <div className="consult-bg-shapes">
        <div className="shape circle-1"></div>
        <div className="shape spiral-1"></div>
      </div>

      <div className="consult-container">
        <div className="consult-content-wrapper">
          
          <div className="consult-text">
            <span className="consult-badge">خدمة مجانية بالكامل</span>
            <h1 className="consult-title">احجز استشارتك <span className="text-highlight">المجانية</span> الآن</h1>
            <p className="consult-desc">
              هل لديك فكرة مشروع وتريد تحويلها إلى واقع؟ أو تمتلك بيزنس وتريد تطويره رقمياً؟ 
              نحن هنا لنضعك على الطريق الصحيح من خلال جلسة استشارية متخصصة لمدة 30 دقيقة.
            </p>
            
            <div className="consult-features">
              <div className="feat-item">
                <span className="feat-icon">✔️</span>
                <p>تحليل دقيق لفكرة مشروعك</p>
              </div>
              <div className="feat-item">
                <span className="feat-icon">✔️</span>
                <p>خطة عمل تسويقية مبدئية</p>
              </div>
              <div className="feat-item">
                <span className="feat-icon">✔️</span>
                <p>تحديد أفضل التقنيات المناسبة لك</p>
              </div>
            </div>
          </div>

          <div className="consult-form-card">
            <h3>املأ بياناتك وسنتواصل معك</h3>
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="input-field">
                <label>الاسم الكامل</label>
                <input type="text" placeholder="مثال: أحمد محمد" required />
              </div>
              <div className="input-field">
                <label>رقم الواتساب</label>
                <input type="tel" placeholder="972XXXXXXXXX" required />
              </div>
              <div className="input-field">
                <label>نوع المشروع</label>
                <select>
                  <option>متجر إلكتروني</option>
                  <option>تطبيق موبايل</option>
                  <option>تسويق رقمي</option>
                  <option>أخرى</option>
                </select>
              </div>
              <div className="input-field">
                <label>رسالة إضافية (اختياري)</label>
                <textarea placeholder="أخبرنا قليلاً عن مشروعك..."></textarea>
              </div>
              <button type="submit" className="consult-btn">تأكيد الحجز</button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Consultation;