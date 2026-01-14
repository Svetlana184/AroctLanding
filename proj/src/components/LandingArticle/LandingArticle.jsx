import React from 'react';
import styles from './LandingArticle.module.scss';
import logo from '../../assets/logoMiniAroct.svg'
import LandingButton from '../LandingButton/LandingButton'

const LandingArticle = ({title, title2 ='', title_span, text, button_text, subtext, theme}) => {
   if(theme == 'dark'){
      return (
          <div className={styles.textHeader}>
                  <div className={styles.text}>
                      <div>
                          <img src={logo} alt="" />
                          <h6>{subtext}</h6>
                      </div>
                      <h2>{title} <span>{title_span}</span>{title2}</h2>
                      <p>{text}</p>
                      <LandingButton name={button_text} hasArrow={true}/>
                  </div>
          </div>
        )
   }
  return (
    <div className={styles.textHeaderLight}>
            <div className={styles.text}>
                <div>
                    <img src={logo} alt="" />
                    <h6>{subtext}</h6>
                </div>
                <h1>{title} <span>{title_span}</span>{title2}</h1>
                <p>{text}</p>
                <LandingButton name={button_text} hasArrow={true}/>
            </div>
    </div>
  )
}

export default LandingArticle;