import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { servicesData, serviceButtons, bottomServices } from '../data/servicesData';
import '../styles/ServiceDetails.css';

const ServiceDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const service = servicesData[slug];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!service) {
    return (
      <section className="service-details-container">
        <div className="service-not-found">
          <h2 >عذراً، هذه الخدمة غير متوفرة حالياً</h2>
          <button onClick={() => navigate('/')}>العودة للرئيسية</button>
        </div>
      </section>
    );
  }

  return (
    <section className="services-container">
      <div className="services-header">
        <span className="services-subtitle">{service.tag}</span>
        <h2 className="services-title">{service.title}</h2>

        <div className="portfolio-grid">
          {service.images.map((img, index) => (
            <div key={index} className="portfolio-item">
              <img src={img} alt={`${service.tag} item ${index + 1}`} />
            </div>
          ))}
        </div>
      </div>

      <div className="services-header">
        <span className="services-subtitle">خدماتنا</span>
        <h3 className="services-title">تفقد خدماتنا المميزة والرائدة في مجال <br />التسويق الرقمي !</h3>

        <div className="services-buttons-wrapper" style={{marginTop:"40px"}}>
          {serviceButtons.map((btn) => (
            <Link
              key={btn.id}
              to={`/services/${btn.slug}`}
              className={`tab-link ${slug === btn.slug ? 'active' : ''}`}
            >
              {btn.title}
            </Link>
          ))}
        </div>
      </div>

    </section>
  );
};

export default ServiceDetails;