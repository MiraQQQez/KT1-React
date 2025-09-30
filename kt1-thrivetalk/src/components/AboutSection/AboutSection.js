/**
 * AboutSection - секция "О нас"
 * © 2024 Igor Silin
 */

import React from 'react';
import styles from './AboutSection.module.css';

const AboutSection = () => {
  return (
    <section className={styles.aboutSection} id="about">
      <div className={styles.container}>
        <div className={styles.aboutContent}>
          <h2 className={styles.sectionTitle}>О нашей мастерской</h2>
          <p className={styles.description}>
            ThriveTalk — это современная велосипедная мастерская с более чем 10-летним опытом работы. 
            Мы специализируемся на профессиональном ремонте и обслуживании велосипедов всех типов.
          </p>
          <p className={styles.description}>
            Наша команда состоит из сертифицированных механиков, которые используют только качественные 
            запчасти и современное оборудование. Мы гарантируем высокое качество работы и индивидуальный 
            подход к каждому клиенту.
          </p>
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>500+</span>
              <span className={styles.statLabel}>Довольных клиентов</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>10</span>
              <span className={styles.statLabel}>Лет опыта</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>24/7</span>
              <span className={styles.statLabel}>Поддержка</span>
            </div>
          </div>
        </div>
        
        <div className={styles.aboutImage}>
          <div className={styles.imagePlaceholder}>
            🔧🚲
            <p>Фото мастерской</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
