import React from 'react'
import './Home.css'
import Navbar from '../../components/Navbar/Navbar'
import heroBanner from '../../assets/hero_banner.jpg'
import title from '../../assets/hero_title.png'
import playIcon from '../../assets/play_icon.png'
import infoIcon from '../../assets/info_icon.png'
import TitleCards from '../../components/TitleCards/TitleCards'
import Footer from '../../components/Footer/Footer'

const Home = () => {
  return (
    <div className='home'>
      <Navbar/>
      <div className="hero">
        <img src={heroBanner} alt="" className='banner-img'/>
        <div className="hero-caption">
          <img src={title} alt="" className='caption-img'/>
          <p>
            discovering his ties to the ancient order, a young man living in modern istanbul embarks on a quest to save the city from the immortal enemy.
          </p>
          <div className="hero-btns">
            <button className='btn'><img src={playIcon} alt="" />PLAY</button>
            <button className='btn dark-btn'><img src={infoIcon} alt=""  />More Info</button>

          </div>
          <div className="title-card">

          <TitleCards/>
          </div>
        </div>
      </div>

      <div className="more-cards">
          <TitleCards title={"Blockbuster Movie"} category={"now_playing"}/>
          <TitleCards title={"Best 10 This Week"} category={"top_rated"}/>
          <TitleCards title={"Only For You" } category={"popular"}/>
          <TitleCards title={"Upcoming"} category={"upcoming"}/>
      </div>
      <Footer/>
    </div>
  )
}

export default Home
