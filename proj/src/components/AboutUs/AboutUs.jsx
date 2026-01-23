import React from 'react'
import vid from '../../assets/video.mp4'
import ab1 from '../../assets/about1.jpg'
import ab2 from '../../assets/about2.jpg'
import styles from './AboutUs.module.scss'

const AboutUs = () => {
  return (
    <section className={styles.About} id='aboutus'>
        <div className={styles.picsLeft}>
          <div>
            <div>
              <h6>Opulent Haven Mansion</h6>
              <p>9876, Boulevard Goldington, TX 12345 US</p>
            </div>
            <img src={ab1} alt="" />
          </div>
          <div>
            <div>
              <h6>Grand Oak Estate</h6>
              <p>5678 CY, Cedar Heights, NY 54321, US</p>
            </div>
            <img src={ab2} alt="" />
          </div>
        </div>
        <div className={styles.maintext}>
          <h3>About us</h3>
          <p>
              Welcome to Arockt, where the future of architecture intertwines with sustainability to create trans formative spaces. Founded with a vision to revolutionize the architectural landscape, 
          </p>
          <p>
            Our mission is simple: to design spaces that inspire, function, and endure. We strive to meet the needs of today without compromising the ability of future generations to meet their own needs.  Our goal is to create buildings that not only stand the test of time but also contribute positively to their surroundings.
          </p>
          <p>
            At Arockt, we are constantly exploring new horizons in architecture and sustainability. We invite you to join us as we continue to design not just buildings, but better futures. Whether you are a potential client, a future team member, or someone interested in sustainable architecture, connect with us and be a part of our journey to make the world a better place through thoughtful and innovative design.
          </p>
           <p>
                Together, let's build the future.
          </p> 
          <button>Build the Future Today</button>
        </div>
        <div className={styles.vid}>
          <div className={styles.vidpic}>
              <video width="640" height="360" autoplay loop controls>
                <source src={vid} type="video/mp4"/>
                Ваш браузер не поддерживает тег video.
              </video>
          </div>
          <div className={styles.vidtext}>
            <h4>Explore our modern <span>residential architectures</span></h4>
            <p>That harmonize everyday living with elegance and Eco-friendliness. From spacious family homes to compact urban residences.</p>
          </div>
        </div>
    </section>
  )
}

export default AboutUs