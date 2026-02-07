import React from 'react';
import { Link } from 'react-router-dom';
import { serviceButtons } from '../data/servicesData';

import '../styles/Services.css';

const Services = () => {
  return (
    <section className="services-container">
      <div className="services-header">
        <span className="services-subtitle">خدماتنا</span>
       <h2 className="services-title">
  تفقد خدماتنا المميزة و الرائدة في مجال <span className="highlight">التسويق الرقمي</span> !
</h2>
      </div>

       <div className="services-buttons-wrapper">
     
          <Link to={`/services/${serviceButtons[1].slug}`} className="service-button">
            <span className="service-button-text">{serviceButtons[1].title}</span>
            <span className="service-button-indicator"></span>
          </Link>
               <Link to={`/services/${serviceButtons[0].slug}`} className="service-button">
            <span className="service-button-text">{serviceButtons[0].title}</span>
            <span className="service-button-indicator"></span>
          </Link>
          <Link to={`/services/${serviceButtons[3].slug}`} className="service-button">
            <span className="service-button-text">{serviceButtons[3].title}</span>
            <span className="service-button-indicator"></span>
          </Link>
           <Link to={`/services/${serviceButtons[2].slug}`} className="service-button">
            <span className="service-button-text">{serviceButtons[2].title}</span>
            <span className="service-button-indicator"></span>
          </Link>
          <Link to={`/services/${serviceButtons[4].slug}`} className="service-button full-width-btn">
            <span className="service-button-text">{serviceButtons[4].title}</span>
            <span className="service-button-indicator"></span>
          </Link>
      </div>


      <div className="promo-section">
        <span className="services-subtitle">خدماتنا</span>
        <h3 className="promo-text">
          يحتاج مشروعك الجديد إلى تسويق جيد <br />
          ليصبح من مجرد فكرة إلى بداية مشرقة !
        </h3>
      </div>

      <div className="services-bottom-grid">
        <div className="service-dark-card">
          <span className="service-dark-number">01</span>
          <h4 className="service-dark-title">تحسين محركات البحث SEO</h4>
          <p className="service-dark-description">نرفع ظهور موقعك في نتائج البحث لزيادة الزيارات وتحقيق نمو مستدام.</p>
          <Link to="/contact" className="service-dark-btn">اطلب تصميمك الآن !</Link>
        </div>
        <div className="service-dark-card">
          <span className="service-dark-number">02</span>
          <h4 className="service-dark-title">إدارة الحملات الإعلانية</h4>
          <p className="service-dark-description">نخطط وننفذ حملات إعلانية مدفوعة تصل إلى جمهورك المستهدف.</p>
          <Link to="/contact" className="service-dark-btn">اطلب تصميمك الآن !</Link>
        </div>
        <div className="service-dark-card">
          <span className="service-dark-number">03</span>
          <h4 className="service-dark-title">إدارة حسابات التواصل</h4>
          <p className="service-dark-description">نصنع محتوى جذاب يعكس هوية علامتك التجارية ويدير حساباتك باحتراف.</p>
          <Link to="/contact" className="service-dark-btn">اطلب تصميمك الآن !</Link>
        </div>
      </div>

      <div className="pagination-dots">
        <span className="dot"></span>
        <span className="dot active"></span>
        <span className="dot"></span>
        <span className="dot"></span>
      </div>
    </section>
  );
};

export default Services;

