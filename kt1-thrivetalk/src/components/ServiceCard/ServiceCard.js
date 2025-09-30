/**
 * ServiceCard - переиспользуемый компонент карточки услуги
 * © 2024 Igor Silin
 */

import React from 'react';
import styles from './ServiceCard.module.css';

const ServiceCard = ({ title, backgroundColor }) => {
  return (
    <div 
      className={styles.serviceCard}
      style={{ backgroundColor: backgroundColor }}
    >
      <div className={styles.divider}></div>
      <h3 className={styles.title}>{title}</h3>
    </div>
  );
};

export default ServiceCard;
