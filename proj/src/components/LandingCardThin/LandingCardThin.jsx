import React from 'react'
import styles from './LandingCardThin.module.scss'

const LandingCardThin = ({img, date, title}) => {
  return (
    <div className={styles.landingCard}>
        <img src={img} alt="" />
        <div className={styles.landingCardText}>
            <p className={styles.logoText}>arockt</p>
            <h5>{title}</h5>
            <p className={styles.dateText}>{date}</p>
        </div>
    </div>
  )
}

export default LandingCardThin