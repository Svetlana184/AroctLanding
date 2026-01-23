import React from 'react'
import LandingButton from '../LandingButton/LandingButton'
import styles from './Contact.module.scss'

const Contact = () => {
  return (
    <section className={styles.contact}>
        <div className={styles.contactDiv}>
            <div>
                <h2>
                    Let’s stay in touch
                </h2>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, 
                    sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
            </div>
            <form action="">
                <input type="text" placeholder='       Enter your email address'/>
                <div className={styles.contactBtn}>
                    <LandingButton name='Subscribe'/>
                </div>
            </form>
            <p>
                We will never spam you. We respect your privacy.
            </p>
        </div>
    </section>
  )
}

export default Contact