import React from 'react'
import styles from './Way.module.scss'
import LandingArticle from '../LandingArticle/LandingArticle'

const Way = () => {
  return (
    <section className={styles.way}>
        <div>

        </div>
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
    </section>
  )
}

export default Way