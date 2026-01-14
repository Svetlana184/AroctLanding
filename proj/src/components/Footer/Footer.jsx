import React from 'react'
import styles from './Footer.module.scss'
import logo from '../../assets/logoAroct.svg'
import f from '../../assets/facebook.svg'
import t from '../../assets/twi.svg'
import g from '../../assets/google.svg'

const Footer = () => {
  return (
    <footer className={styles.footerLanding}>
        <div  className={styles.footerLandingDiv}>
            <div className={styles.footerTop}>
                    <div className={styles.footerTopText}>
                        <img className={styles.logoLanding} src={logo} alt="" />
                        <p>We are pioneers in crafting environments that enhance human interactions and respect our planet.</p>
                        <ul>
                            <li>
                                <img src={f} alt="" />
                            </li>
                            <li>
                                <img src={t} alt="" />
                            </li>
                            <li>
                                <img src={g} alt="" />
                            </li>
                        </ul>
                    </div>
                <div className={styles.footerTopList}>
                    <ul>
                        <li className={styles.footerTopListHeader}>
                            <h6>Product</h6>
                        </li>
                        <li>Features</li>
                        <li>Solutions</li>
                        <li>Pricing</li>
                        <li>Tutorials</li>
                        <li>Updates</li>
                    </ul>
                    <ul>
                        <li className={styles.footerTopListHeader}>
                            <h6>Remaining</h6>
                        </li>
                        <li>Blog</li>
                        <li>Newsletter</li>
                        <li>Help Centre</li>
                        <li>Careers</li>
                        <li>Support</li>
                    </ul>
                    <ul>
                        <li className={styles.footerTopListHeader}>
                            <h6>Product</h6>
                        </li>
                        <li>Features</li>
                        <li>Solutions</li>
                        <li>Pricing</li>
                        <li>Tutorials</li>
                        <li>Updates</li>
                    </ul>
                    <ul>
                        <li className={styles.footerTopListHeader}>
                            <h6>Remaining</h6>
                        </li>
                        <li>Blog</li>
                        <li>Newsletter</li>
                        <li>Help Centre</li>
                        <li>Careers</li>
                        <li>Support</li>
                    </ul>
                </div>
            </div>
            <div className={styles.footerLine}></div>
            <p className={styles.footerBottom}>Copyright © 2024 Arockt. All rights reserved.</p>
        </div>
    </footer>
  )
}

export default Footer