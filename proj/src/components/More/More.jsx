import React from 'react'
import styles from './More.module.scss'
import LandingCard from '../LandingCard/LandingCard'
import LandingCardThin from '../LandingCardThin/LandingCardThin'

const More = () => {
  return (
    <section className={styles.more}>
        <div className={styles.moreText}>
            <h2><span>Checkout More</span> Update</h2>
            <p> Join us in exploring spaces designed not just for today, but for a sustainable tomorrow.</p>
        </div>
        <div className={styles.moreCards}>
            <ul>
                <li>
                    <LandingCard 
                    img='../../src/assets/update1.png' 
                    date='20.12.2024' 
                    title='First-Time Homebuyers Rejoice as MortgageRates Hit All-Time Low'/>
                </li>
                <li>
                    <LandingCardThin
                    img='../../src/assets/update2.png' 
                    date='20.12.2024' 
                    title='First-Time Homebuyers Rejoice as MortgageRates Hit All-Time Low'
                    />
                </li>
                <li>
                    <LandingCardThin
                    img='../../src/assets/update3.png' 
                    date='20.12.2024' 
                    title='First-Time Homebuyers Rejoice as MortgageRates Hit All-Time Low'
                    />
                </li>
            </ul>   
            <ul>
                <li>
                    <LandingCard 
                    img='../../src/assets/update4.png' 
                    date='20.12.2024' 
                    title='First-Time Homebuyers Rejoice as MortgageRates Hit All-Time Low'/>
                </li>
                <li>
                    <LandingCard 
                    img='../../src/assets/update5.png' 
                    date='20.12.2024' 
                    title='First-Time Homebuyers Rejoice as MortgageRates Hit All-Time Low'/>
                </li>
            </ul>
        </div>
        
    </section>
  )
}

export default More