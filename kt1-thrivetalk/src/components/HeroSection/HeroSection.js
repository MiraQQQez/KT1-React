/**
 * HeroSection - главная секция Веломастерской "Велозар"
 * © 2024 Igor Silin
 */

import React from 'react';
import styles from './HeroSection.module.css';
import din1 from '../../assets/images/din1.png';

const HeroSection = () => {
  return (
    <section className={styles.heroSection}>
      <div className={styles.container}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>
            Веломастерская <span className={styles.highlight}>"Велозар"</span>
          </h1>
          
          <p className={styles.description}>
            Мы, мастера веломастерской «Велозар», как раз те самые счастливые люди, которые смогли превратить свое увлечение и хобби в профессию. Мы сами любим кататься и хотим чтобы Ваш двухколесный друг приносил Вам только радость и удовольствие от езды.
          </p>
        </div>
        
        <div className={styles.heroImage}>
          <img src={din1} alt="Динозавр на велосипеде" className={styles.dinosaurImage} />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
