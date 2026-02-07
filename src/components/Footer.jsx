import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer-wrapper">
      <section className="newsletter-full-section">
        <div className="newsletter-container">
          <div className="newsletter-content">
            <h2 className="newsletter-heading">هل تريد ان تصلك عروضنا ؟</h2>
            <div className="newsletter-input-wrapper">
              <input 
                type="email" 
                placeholder="البريد الالكتروني" 
                className="newsletter-input" 
              />
              <button className="newsletter-submit-btn">انضم الينا</button>
            </div>
          </div>
        </div>
      </section>

      <div className="main-footer">
        <div className="footer-container">
          
          <div className="footer-col info-col">
            <h2 className="footer-logo-text">رواد</h2>
            <p className="footer-desc">
              نجمع بين قوة الابتكار والتكنولوجيا لنقدم حلولاً رقمية متكاملة، 
              نتمتع بفريق عمل متخصص ومؤهل لنكون جناحك التقني !
            </p>
           <div className="social-icons-wrapper">
  <a
    href="https://wa.me/xxxxxxxxx"
    className="social-icon-circle"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img
      src="/images/whatsapp.png"
      alt="WhatsApp"
      width="20"
      height="20"
    />
  </a>

  <a
    href="https://facebook.com"
    className="social-icon-circle"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img
      src="/images/facebook.png"
      alt="Facebook"
      width="20"
      height="20"
    />
  </a>

  <a
    href="https://instagram.com"
    className="social-icon-circle"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img
      src="/images/instgram.png"
      alt="Instagram"
      width="20"
      height="20"
    />
  </a>
</div>
          </div>

          <div className="footer-col links-col">
            <h3 className="col-title">الصفحات</h3>
            <ul className="footer-links">
              <li><Link to="/">الرئيسية</Link></li>
              <li><Link to="/services">خدماتنا</Link></li>
              <li><Link to="/contact">تواصل معنا</Link></li>
              <li><Link to="/about">من نحن</Link></li>
            </ul>
          </div>

          <div className="footer-col links-col">
            <h3 className="col-title">الشركة</h3>
            <ul className="footer-links">
              <li><Link to="/privacy">سياسة الخصوصية</Link></li>
              <li><Link to="/terms">البنود والظروف</Link></li>
            </ul>
            
            <h3 className="col-title mt-30">مجتمعنا</h3>
            <ul className="footer-links">
              <li><Link to="/help">مساعدة</Link></li>
              <li><Link to="/consultation">الاستشارات المجانية</Link></li>
              <li><Link to="/newsletter">البريد الالكتروني</Link></li>
            </ul>
          </div>

          <div className="decoration-dots-footer"></div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;