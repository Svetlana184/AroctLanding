import React from 'react'
import vid from '../../assets/video.mp4'

const AboutUs = () => {
  return (
    <section id='aboutus'>
        <div>
          <div>
            <div>
              <h6>Opulent Haven Mansion</h6>
              <p>9876, Boulevard Goldington, TX 12345 US</p>
            </div>
            <img src="" alt="" />
          </div>
          <div>
            <div>
              <h6>Grand Oak Estate</h6>
              <p>5678 CY, Cedar Heights, NY 54321, US</p>
            </div>
            <img src="" alt="" />
          </div>
        </div>
        <div>
          <h3>About us</h3>
          <p>Welcome to Arockt, where the future of architecture intertwines with sustainability to create trans formative spaces. Founded with a vision to revolutionize the architectural landscape, 
            <br />
              Our mission is simple: to design spaces that inspire, function, and endure. We strive to meet the needs of today without compromising the ability of future generations to meet their own needs.  Our goal is to create buildings that not only stand the test of time but also contribute positively to their surroundings.
              <br />
              At Arockt, we are constantly exploring new horizons in architecture and sustainability. We invite you to join us as we continue to design not just buildings, but better futures. Whether you are a potential client, a future team member, or someone interested in sustainable architecture, connect with us and be a part of our journey to make the world a better place through thoughtful and innovative design.
              <br />
              Together, let's build the future.
          </p>
          <button>Build the Future Today</button>
        </div>
        <div>
          <div>
            <div>
              <video width="640" height="360" controls poster="cover.jpg">
                <source src={vid} type="video/mp4"/>
                Ваш браузер не поддерживает тег video.
              </video>
              <h6>Serenity Manor</h6>
              <p>1234 Tranquil Avenue Willowbrook, CA 98765, US</p>
            </div>
          </div>
          <div>
            <h4>Explore our modern <span>residential architectures</span></h4>
            <p>That harmonize everyday living with elegance and Eco-friendliness. From spacious family homes to compact urban residences.</p>
          </div>
        </div>
    </section>
  )
}

export default AboutUs