import React from "react";
import "../styles/About.css"

const About = () => {
  return (
    <section className="about-section" dir="rtl">
      <div className="about-container">
        
        <div className="about-text-content">
          <span className="about-subtitle">— من نحن ؟</span>
          <h2 className="about-heading">
            منصة <span className="highlight-wrapper">رواد <span className="purple-circle"></span></span>
          </h2>
          <p className="about-description">
            رواد هي منصة رقمية متكاملة تهدف إلى مساعدة الشركات الصغيرة والمتوسطة، 
            ورواد الأعمال، ومدراء التسويق على بناء حضور رقمي قوي وفعّال. 
            تُوفر المنصة خدمات تصميم وتطوير المواقع الإلكترونية، تطوير تطبيقات الجوال، 
            إدارة صفحات السوشيال ميديا، إدارة الحملات الترويجية، وتحسين محركات البحث (SEO)، 
            مع التركيز على تقديم نتائج ملموسة وقابلة للقياس.
          </p>
        </div>

        <div className="about-image-wrapper">
          <div className="concentric-circles"></div>
          
          <div className="image-frame">
            <div className="zigzag-decoration top-left"></div>
            <img
              src="/images/who.png" 
              alt="من نحن"
              className="about-main-img"
            />
            <div className="zigzag-decoration bottom-right"></div>
          </div>
        </div>

   
      </div>
    </section>
  );
};

export default About;