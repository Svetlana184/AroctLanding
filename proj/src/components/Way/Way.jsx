import React from 'react'
import styles from './Way.module.scss'
import LandingArticle from '../LandingArticle/LandingArticle'
import LandingSlider2 from '../LandingSlider2/LandingSlider2'

const Way = () => {
  return (
    <section className={styles.way} id='way'>
       <div></div>
        <div>
          <LandingArticle
          title="See how Arockt" 
          title_span="is paving the way " 
          title2='in architecture'
          subtext="Landmarks" 
          text="with buildings that are landmarks not only in design but in environmental 
          responsibility. These projects highlight innovative uses of renewable materials 
          and technologies that reduce ecological footprints."
          button_text="Book Your Dream House"
          theme="dark"
          />
          
           <LandingSlider2/>
        </div>
        
    </section>
  )
}

export default Way