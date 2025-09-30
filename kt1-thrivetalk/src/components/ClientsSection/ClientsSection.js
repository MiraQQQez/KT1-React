/**
 * ClientsSection - секция о клиентах и дополнительных услугах
 * © 2024 Igor Silin
 */

import React from 'react';
import styles from './ClientsSection.module.css';

const ClientsSection = () => {
  return (
    <section className={styles.clientsSection}>
      <div className={styles.container}>
        <div className={styles.content}>
          <p className={styles.description}>
            Приехав к нам однажды, многие наши клиенты становятся постоянными, а часть из них даже друзьями.
          </p>
          
          <p className={styles.description}>
            А также в нашей мастерской можно отремонтировать электросамокат и электровелосипед.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
