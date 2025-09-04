import React from 'react'
import styles from './header.module.scss'

const Header = ({ headerText }) => {
  return (

    <div
      className={styles.heading}
    >
      {headerText}
    </div>

  )
}

export default Header;
