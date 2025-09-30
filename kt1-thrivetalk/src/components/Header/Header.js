/**
 * Header - шапка сайта с навигацией Велозар
 * © 2024 Igor Silin
 */

import React from 'react';
import NavItem from './Navigation/NavItem/NavItem';
import styles from './Header.module.css';
import logo from '../../assets/images/logo.svg';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <img src={logo} alt="Велозар" className={styles.logoImage} />
        </div>
        
        <nav className={styles.navigation}>
          <NavItem text="О нас" href="#about" active={true} />
          <NavItem text="Услуги" href="#services" />
          <NavItem text="Аренда" href="#rental" />
        </nav>
        
        <button className={styles.contactButton}>
          Связаться
        </button>
      </div>
    </header>
  );
};

export default Header;
