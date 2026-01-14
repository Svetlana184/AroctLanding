import React from 'react'
import styles from './Meeting.module.scss'
import LandingArticle from '../LandingArticle/LandingArticle'
import LandingSlider from '../LandingSlider/LandingSlider'

const Meeting = () => {
  return (
    <section className={styles.meeting} id='meeting'>
        <LandingArticle
        title="Architectural"
        title2=' Innovations' 
        title_span="Elegance Meets" 
        subtext="Our Collection" 
        text="At Arockt, where each project embodies our commitment to innovation, sustainability, 
        and architectural excellence. Dive into our diverse portfolio, showcasing a blend of aesthetics, 
        functionality, and environmentally conscious design across various domains."
        button_text="Book Your Dream House"
        />
        <LandingSlider/>
    </section>
  )
}

export default Meeting