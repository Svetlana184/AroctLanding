import './App.scss'
import AboutUs from './components/AboutUs/AboutUs'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'
import LandingNav from './components/LandingNav/LandingNav'
import Meeting from './components/Meeting/Meeting'
import More from './components/More/More'
import Way from './components/Way/Way'

function App() {
  return (
    <>
      <LandingNav/>
      <Header/>
      <Meeting/>
      <AboutUs/>
      <Way/>
      <More/>
      <Contact/>
      <Footer/>
    </>
  )
}

export default App
