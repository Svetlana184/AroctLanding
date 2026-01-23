import React, { useState } from 'react'
import styles from './Way.module.scss'
import LandingSlider2 from '../LandingSlider2/LandingSlider2'
import logo from '../../assets/logoMiniAroct.svg'
import LandingButton from '../LandingButton/LandingButton'
import {ways} from '../../data.js'

const Way = () => {
  const [selectedImage, setSelectedImage] = useState(1);
  const handleChange = (id) => {
    setSelectedImage(id)
  }
  return (
    <section className={styles.way} id='way'>
       <div className={styles.wayPic}>
        <img src={ways.find(w => w.id === selectedImage).pic} alt="" />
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
          <div className={styles.waySlider}>
              <LandingSlider2 onDataChange={handleChange}/>
          </div>
        </div> 
    </section>
  )
}

export default Way