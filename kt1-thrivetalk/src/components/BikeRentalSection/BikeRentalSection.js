/**
 * BikeRentalSection - секция проката велосипедов
 * © 2024 Igor Silin
 */

import React from 'react';
import styles from './BikeRentalSection.module.css';
import bikesImage from '../../assets/images/linkedin-sales-navigator-402831.png';

const BikeRentalSection = () => {
  return (
    <section className={styles.bikeRentalSection}>
      <div className={styles.container}>
        <div className={styles.imageContainer}>
          <img 
            src={bikesImage} 
            alt="Прокат велосипедов" 
            className={styles.bikesImage}
          />
        </div>
        
        <div className={styles.textContainer}>
          <h2 className={styles.title}>Прокат велосипедов</h2>
          
          <p className={styles.description}>
            У нас вы можете взять на прокат хорошо обслуженные и настроенные велосипеды. 
            Как раз мы находимся в прекрасном парке!
          </p>
        </div>
      </div>
    </section>
  );
};

export default BikeRentalSection;
