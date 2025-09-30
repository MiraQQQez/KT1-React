/**
 * ServicesOfferSection - секция "Что мы предлагаем"
 * © 2024 Igor Silin
 */

import React from 'react';
import styles from './ServicesOfferSection.module.css';
import image1 from '../../assets/images/image 1.png';

const ServicesOfferSection = () => {
  return (
    <section className={styles.servicesOfferSection}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.title}>Что мы предлагаем</h2>
          <p className={styles.description}>
            В нашей мастерской можно выполнить комплексное техническое обслуживание велосипеда, ремонт и настройку всех его узлов, шиномонтажные работы. Вовремя проведенное ТО велосипеда помогает избежать многих проблем и дорогого ремонта. Все работы выполняем качественно и с душой.
          </p>
        </div>
        
        <div className={styles.imageContainer}>
          <img src={image1} alt="Велосипед в мастерской" className={styles.bikeImage} />
        </div>
      </div>
    </section>
  );
};

export default ServicesOfferSection;
