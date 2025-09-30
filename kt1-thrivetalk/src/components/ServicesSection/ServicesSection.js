/**
 * ServicesSection - секция с тремя карточками услуг
 * © 2024 Igor Silin
 */

import React from 'react';
import ServiceCard from '../ServiceCard/ServiceCard';
import styles from './ServicesSection.module.css';

const ServicesSection = () => {
  const services = [
    {
      title: 'Годовое ТО',
      backgroundColor: '#2c3e50' // темно-синий
    },
    {
      title: 'Выравнивание колес',
      backgroundColor: '#3498db' // синий
    },
    {
      title: 'Настройка переключателей',
      backgroundColor: '#7fb069' // зеленый
    }
  ];

  return (
    <section className={styles.servicesSection}>
      <div className={styles.servicesGrid}>
        {services.map((service, index) => (
          <ServiceCard
            key={index}
            title={service.title}
            backgroundColor={service.backgroundColor}
          />
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
