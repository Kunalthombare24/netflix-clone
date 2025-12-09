import React, { useEffect, useRef } from 'react'
import './Navebar.css'
import logo from '../../assets/logo.png'
import searchIcon from '../../assets/search_icon.svg'
import bellIcon from '../../assets/bell_icon.svg'
import profileImg from '../../assets/profile_img.png'
import cartIcon from '../../assets/caret_icon.svg'
import { logout } from '../../firebase'

const Navebar = () => {

  const naveRef = useRef();

  // useEffect(() => {
  //   const handleScroll = () => {
  //     if(!naveRef.current) return;

  //     window.addEventListener("scroll", () => {
  //     if(window.scrollY >= 80){
  //       naveRef.current.classList.add("dark-nave")
  //     }else{
  //       naveRef.current.classList.remove("dark-nave") 
  //     }
  //   })
  //   }
  // }, [])
  
  useEffect(() => {
  const handleScroll = () => {
    if (!naveRef.current) return;   // Prevent null error

    if (window.scrollY >= 80) {
      naveRef.current.classList.add("dark-nave");
    } else {
      naveRef.current.classList.remove("dark-nave");
    }
  };

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll); // Cleanup
  };
}, []);

  return (
    <div ref={naveRef} className='navebar'>
      <div className='navebar-left'>
        <img src={logo} alt="" />
        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browse by Languages</li>
        </ul>
      </div>
      <div className='navebar-right'>
        <img src={searchIcon} alt="searchicon" className='icons' />
        <p>Children</p>
        <img src={bellIcon} alt="" className='icons' />
        <div className="navebar-profile">
          <img src={profileImg} alt="" className='profile' />
          <img src={cartIcon} alt="" />
          <div className="dropdown">
            <p onClick={() => {logout()}} >Sign Out Netflix</p>
            {/* start here */}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navebar