import React from 'react'
import './Footer.css'
import FB from '../../assets/facebook_icon.png'
import IG from '../../assets/instagram_icon.png'
import TWT from '../../assets/twitter_icon.png'
import YT from '../../assets/youtube_icon.png'

const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-icon">
        <img src={FB} alt="" />
        <img src={IG} alt="" />
        <img src={TWT} alt="" />
        <img src={YT} alt="" />

      </div>

  <ul>
    <li>Audio Description</li>
    <li>Help Centre</li>
    <li>Gift Cards</li>
    <li>Media Centre</li>
    <li>Investor Relations</li>
    <li>Jobs</li>
    <li>Terms of Use</li>
    <li>Privacy</li>
    <li>Legal Notices</li>
    <li>Cookie Preferences</li>
    <li>Corporate Information</li>
    <li>Contact Us</li>
  </ul>
      <p className='copyright'>© 1997-2024 Netflix, Inc.</p>
      
    </div>
  )
}

export default Footer
