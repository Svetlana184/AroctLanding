import arrow from '../../assets/arrowAroct.svg'
import styles from './LandingButton.module.scss'

const LandingButton = ({name, hasArrow = false}) => {
   let buttonContent = <></>;
   if(hasArrow){
    buttonContent = <><p>{name}</p><img src={arrow} alt="" /></>
   }else{
    buttonContent = <p>{name}</p>;
   }
  
    return (
    <button className={styles.landingButton}>
        {buttonContent}
    </button>
  )
}

export default LandingButton