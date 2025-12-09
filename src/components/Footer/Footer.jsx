import React from 'react'
import './Footer.css'
import youtubIcon from '../../assets/youtube_icon.png'
import twitterIcon from '../../assets/twitter_icon.png'
import instagramIcon from '../../assets/instagram_icon.png'
import facebookbIcon from '../../assets/facebook_icon.png'

const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-icons">
        <img src={youtubIcon} alt="youtubeicon" />
        <img src={twitterIcon} alt="twittericon" />
        <img src={instagramIcon} alt="instagramicon" />
        <img src={facebookbIcon} alt="facebookicon" />
      </div>
      <ul>
        <li>Audio Description</li>
        <li>Help Center</li>
        <li>Gift Cards</li>
        <li>Media Center</li>
        <li>Investor Reletions</li>
        <li>Jobs</li>
        <li>Terms of Use</li>
        <li>Privecy</li>
        <li>Legal Notices</li>
        <li>Cookies Preferences</li>
        <li>Corporate Information</li>
        <li>Contact Us</li>
      </ul>
      <p className="copyright-text">© 1997-2023 Netflix, Inc.</p>
    </div>
  )
}

export default Footer