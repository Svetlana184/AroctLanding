import React from 'react'
import styles from './Header.module.scss'
import LandingArticle from '../LandingArticle/LandingArticle'

const Header = () => {
  return (
    <header className={styles.landingHeader}>
        <LandingArticle 
        title="Discover your Dream" 
        title_span="Home" 
        subtext="Welcome to arockt" 
        text="where the future of architecture intertwines with sustainability to create transformative spaces,
                     we are pioneers in crafting environments that enhance human interactions and respect our planet."
        button_text="Get Started"
        theme="dark"
        />
        <div className={styles.rightHeader}>
            <div className={styles.right}>
                <div className={styles.share}>
                    <button>+</button>
                    <p>share</p>
                </div>
                <ul>
                    <li><a href="#meeting">01</a></li>
                    <li><a href="#aboutus">02</a></li>
                    <li><a href="#way">03</a></li>
                </ul>
            </div>
        </div>
    </header>
  )
}

export default Header