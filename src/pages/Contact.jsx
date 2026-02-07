import React from "react";
import "../styles/Contact.css";

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();

    alert("تم إرسال رسالتك بنجاح! سنتواصل معك قريبًا.");
  };

  return (
    <section className="contact-section" id="contact" dir="rtl">
      <div className="blue-blur-glow">
        <img src="" alt="" />
      </div>
      <div className="spiral-shape">
        <img src="images/Vector.png" alt="" />
      </div>
      <div className="dots-shape">
        {" "}
        <img src="images/dots-shape" alt="" />
      </div>
      <div className="zigzag-shape">
        <img src="images/zigzag-shape.png" alt="" />
      </div>

      <div className="contact-container">
        <div className="contact-card">
          {/* الجانب الأيمن: الفورم */}
          <div className="contact-form-side">
            <h2 className="form-title">تواصل معنا !</h2>
            <p className="form-subtitle">
              نحن هنا لمساعدتك، فلا تتردد في التواصل والاستفسار !
            </p>

            <form className="actual-form" onSubmit={handleSubmit}>
              <div className="input-group">
                <input
                  type="text"
                  placeholder="ادخل اسمك من فضلك"
                  required
                  className="form-input"
                />
              </div>

              <div className="input-group">
                <input
                  type="email"
                  placeholder="أدخل البريد الالكتروني"
                  required
                  className="form-input"
                />
              </div>

              <div className="input-group">
                <textarea
                  placeholder="أكتب رسالتك..."
                  rows="5"
                  required
                  className="form-textarea"
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                أرسل الرسالة
              </button>
            </form>
          </div>

          {/* الجانب الأيسر: الخريطة والمعلومات */}
          <div className="contact-info-side">
            <div className="map-container">
              <img
                src="/images/Map.png"
                alt="خريطة موقعنا في غزة، فلسطين"
                className="map-img"
              />
            </div>

            <div className="info-details">
              <div className="info-item">
                <div className="icon-wrapper">
                  <img src="/images/Group 28.png" alt="أيقونة الموقع" />
                </div>
                <p className="info-text">فلسطين، غزة</p>
              </div>

              <div className="info-item">
                <div className="icon-wrapper">
                  <img src="images/Group 26.png" alt="أيقونة الهاتف" />
                </div>
                <p className="info-text" dir="ltr">
                  +972 59-208-9037
                </p>
              </div>

              <div className="info-item">
                <div className="icon-wrapper">
                  <img
                    src="images/Group 27.png"
                    alt="أيقونة البريد الإلكتروني"
                  />
                </div>
                <p className="info-text">qasembahaa2003@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <a
        href="https://wa.me/972592089037"
        className="whatsapp-float-link"
        target="_blank"
        rel="noopener noreferrer"
        title="تواصل معنا عبر واتساب"
        aria-label="زر التواصل عبر واتساب"
      >
        <img src="/images/Group 34 .png" alt="واتساب" width="35" height="35" />
      </a>
    </section>
  );
};

export default Contact;
