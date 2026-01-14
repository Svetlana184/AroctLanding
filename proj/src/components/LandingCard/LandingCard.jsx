import React from 'react'
import styles from './LandingCard.module.scss'

const LandingCard = ({img, date, title}) => {
  return (
    <div className={styles.landingCard}>
        <img src={img} alt="" />
        <div className={styles.landingCardText}>
            <div>
                <p className={styles.logoText}>arockt</p>
                <p className={styles.dateText}>{date}</p>
            </div>
            <h5>{title}</h5>
        </div>
    </div>
  )
}

export default LandingCard