/**
 * NavItem - переиспользуемый компонент пункта навигации
 * © 2024 Igor Silin
 */

import React from 'react';
import styles from './NavItem.module.css';

const NavItem = ({ text, href, active = false }) => {
  return (
    <a 
      href={href} 
      className={`${styles.navItem} ${active ? styles.active : ''}`}
    >
      {text}
    </a>
  );
};

export default NavItem;
