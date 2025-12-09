import React from 'react'
import './Home.css'
import Navebar from '../../components/Navebar/Navebar'
import hereBanner from '../../assets/hero_banner.jpg'
import heroTitle from '../../assets/hero_title.png'
import playIcon from '../../assets/play_icon.png'
import infoIcon from '../../assets/info_icon.png'
import TitleCards from '../../components/TitleCards/TitleCards'
import Footer from '../../components/Footer/Footer'


const Home = () => {
  return (
    <div className='home'>
      <Navebar />
      <div className="hero">
        <img src={hereBanner} alt="" className='banner-img' />
        <div className="hero-caption">
          <img src={heroTitle} alt="" className='caption-img' />
          <p>Discovering his this to a secret ancient other, a young man living in modern Istanbul emarks on a quest to save the city from an immortal enemy.</p>
          <div className="hero-btn">
            <button className='btn'><img src={playIcon} alt="" />Play</button>
            <button className='btn dark-btn'><img src={infoIcon} alt="" />More Info</button>
          </div>
          <TitleCards />
        </div>
      </div>
      <div className="more-cards">
        <TitleCards title={"Blockbuster Movies"} category={"popular"}/>
        <TitleCards title={"Only on Netflix"} category={"top_rated"}/>
        <TitleCards title={"Upcoming"} category={"upcoming"}/>
        <TitleCards title={"Top Pics for you"} category={"now_playing"} />
      </div>
      <Footer/>
    </div>
  )
}

export default Home