import React from 'react'
import styles from './Way.module.scss'
import LandingSlider2 from '../LandingSlider2/LandingSlider2'
import logo from '../../assets/logoMiniAroct.svg'
import LandingButton from '../LandingButton/LandingButton'

const Way = () => {
  return (
    <section className={styles.way} id='way'>
       <div className={styles.wayPic}>
        Picture
       </div>
        <div className={styles.wayArt}>
          <div className={styles.textHeader}>
                  <div className={styles.text}>
                      <div>
                          <img src={logo} alt="" />
                          <h6>Landmarks</h6>
                      </div>
                      <h2>See how Arockt <span>is paving the way </span>in architecture</h2>
                      <p>with buildings that are landmarks not only in design but in environmental 
          responsibility. These projects highlight innovative uses of renewable materials 
          and technologies that reduce ecological footprints.</p>
                      <LandingButton name="Book Your Dream House" hasArrow={true}/>
                  </div>
          </div>
          
           <LandingSlider2/>
        </div>
        
    </section>
  )
}

export default Way