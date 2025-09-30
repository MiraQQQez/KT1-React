/**
 * RentalSection - секция аренды велосипедов
 * © 2024 Igor Silin
 */

import React from 'react';
import styles from './RentalSection.module.css';

const RentalSection = () => {
  return (
    <section className={styles.rentalSection} id="rental">
      <div className={styles.container}>
        <div className={styles.rentalImage}>
          <div className={styles.imagePlaceholder}>
            🚴‍♂️🚴‍♀️
            <p>Велосипеды в аренду</p>
          </div>
        </div>
        
        <div className={styles.rentalContent}>
          <h2 className={styles.sectionTitle}>Аренда велосипедов</h2>
          <p className={styles.description}>
            Не хватает собственного велосипеда? Не проблема! У нас есть широкий выбор 
            качественных велосипедов для аренды на любой вкус и потребности.
          </p>
          <p className={styles.description}>
            От городских велосипедов до горных моделей — мы поможем вам выбрать 
            идеальный вариант для ваших приключений.
          </p>
          
          <div className={styles.features}>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>✅</span>
              <span>Современные модели</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>✅</span>
              <span>Техническое обслуживание</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>✅</span>
              <span>Доступные цены</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>✅</span>
              <span>Гибкие условия аренды</span>
            </div>
          </div>
          
          <button className={styles.rentalButton}>
            Арендовать велосипед
          </button>
        </div>
      </div>
    </section>
  );
};

export default RentalSection;
