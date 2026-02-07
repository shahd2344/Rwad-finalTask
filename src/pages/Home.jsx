import React from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";

const Home = () => {
  return (
    <div className="home-page" dir="rtl">
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-image-container">
            <div className="image-frame-decorated">
              <img
                src="/images/hero.png"
                alt="فريق عمل رواد"
                className="main-hero-img"
              />
              <div className="frame-decoration-dots"></div>
            </div>
          </div>
          <div className="hero-text">
            <span className="platform-label">منصة رواد</span>
            <h1 className="main-title">
              نجمع بين قوة الابتكار والتكنولوجيا لنقدم حلولاً رقمية متكاملة
              نتمتع بفريق عمل متخصص ومؤهل لنكون جناحك التقني !
            </h1>
            <button className="cta-button">انضم إلينا !</button>
          </div>
        </div>
        <div className="floating-shape spiral-top"></div>
        <div className="floating-shape circle-blue"></div>
      </section>

      <section className="services-intro-section">
        <div className="container">
          <span className="subtitle">- خدماتنا</span>
          <h2 className="services-title">
            يحتاج مشروعك الناشئ تصميم جيد ليجذب المستخدمين ! <br />
          </h2>
        </div>
      </section>

      <div className="services-bottom-grid">
        <div className="service-dark-card">
          <span className="service-dark-number">01</span>
          <h4 className="service-dark-title">تصميم شعارات</h4>
          <p className="service-dark-description">
            الشعار الجيد يجذب انتباه العميل، فنحن نبتكر لك بطريقة احترافية
            وجذابة.
          </p>
          <button className="service-dark-btn">اطلب تصميمك الآن !</button>
        </div>

        <div className="service-dark-card">
          <span className="service-dark-number">02</span>
          <h4 className="service-dark-title">تصميم إعلانات</h4>
          <p className="service-dark-description">
            الإعلان الجيد يجذب عملائك، نصمم لك الإعلان بطريقة مبتكرة وجذابة.
          </p>
          <button className="service-dark-btn">اطلب تصميمك الآن !</button>
        </div>

        <div className="service-dark-card">
          <span className="service-dark-number">03</span>
          <h4 className="service-dark-title">تصميم مواقع</h4>
          <p className="service-dark-description">
            الفكرة التي تدور في رأسك نحتاج إلى تنفيذ فني يبهر العملاء.
          </p>
          <button className="service-dark-btn">اطلب تصميمك الآن !</button>
        </div>
      </div>

      <div className="pagination-dots">
        <span className="dot"></span>
        <span className="dot active"></span>
        <span className="dot"></span>
        <span className="dot"></span>
      </div>

      <section className="why-us-section">
        <div className="why-us-container">
          <div className="why-us-text">
            <span className="subtitle">- لماذا نحن ؟</span>
            <h2 className="why-us-heading">
              نقدم حلولاً مبتكرة وموثقة لتلبية احتياجات عملك بكفاءة وجودة عالية
              !
            </h2>
            <p className="why-us-description">
              شركتنا تبرز بفخر كوجهة مثالية لاحتياجاتك في مجالات التسويق الرقمي
              وإنشاء المواقع الإلكترونية وتطبيقات الهاتف النقال وإدارة صفحات
              السوشيال ميديا وإدارة الحملات الترويجية وتحسين محركات البحث!
            </p>
          </div>
          <div className="why-us-image-wrapper">
            <div className="zigzag-decoration top-right"></div>
            <img
              src="/images/about.png"
              alt="لماذا نحن"
              className="why-us-img"
            />
            <div className="zigzag-decoration bottom-left"></div>
          </div>
        </div>
      </section>
      <section className="testimonials-section">
        <div className="container">
          <div className="testimonials-header">
            <span className="subtitle">- آراء عملائنا -</span>
            <h2 className="main-title">
              إبداعنا في مجالاتنا يلهم <span className="highlight-dark">الثقة</span>، نحن <br /> 
              هنا لنبني <span className="underline-blue">مستقبلك الرقمي !</span>
            </h2>
          </div>

          <div className="testimonial-card">
           
            <div className="top-arrow-icon">
               <img src="/images/arrow-up.png" alt="" />
            </div>

            <div className="card-inner-content">
              
              <div className="testimonial-image-side">
                <img 
                  src="/images/person image.png" 
                  alt="سارة محمد" 
                  className="client-img" 
                />
              </div>
              <div className="testimonial-text-side">
                <p className="quote-paragraph">
                  " تجربتي مع هذه الشركة كانت استثنائية بكل معنى الكلمة! خدماتهم في 
                  مجالات التسويق والتصميم تفوق كل التوقعات، وأنا فخورة بأنني 
                  اخترتهم لتحويل أفكاري إلى واقع رائع! "
                </p>
                <h3 className="client-name">سارة محمد</h3>
              </div>
              
            </div>
          </div>

          <div className="testimonials-footer">
            <div className="pagination-dots">
              <span className="dot"></span>
              <span className="dot active"></span>
              <span className="dot"></span>
              <div className="large-dot-decoration"></div>
            </div>
            
        
           
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
