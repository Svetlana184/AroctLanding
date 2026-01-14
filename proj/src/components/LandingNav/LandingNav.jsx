import logo from '../../assets/logoAroct.svg'
import LandingButton from '../LandingButton/LandingButton'
import styles from './LandingNav.module.scss'


const LandingNav = () => {
  return (
    <nav>
        <div className={styles.landingNav}>
            <img src={logo} alt="logo" />
            <div>
                <ul>
                    <li>Home</li>
                    <li>About</li>
                    <li>Portfolio</li>
                    <li>Services</li>
                </ul>
                <LandingButton name={"Contact Us"}/>
            </div>
        </div>
    </nav>
  )
}

export default LandingNav