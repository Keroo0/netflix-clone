import React, {useRef, useEffect} from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import searchIcon from '../../assets/search_icon.svg'
import bellIcon from '../../assets/bell_icon.svg'
// import profileIcon from '../../assets/profile_icon.svg'
import profileImg from '../../assets/profile_img.png'
import caretIcon from '../../assets/caret_icon.svg'
import { logout } from '../../firebase'

const Navbar = () => {

  const navRef=useRef();
  useEffect(()=>{
    window.addEventListener('scroll', () => {
      if (window.scrollY >80){
        navRef.current.classList.add("nav-black");
      } else {
        navRef.current.classList.remove("nav-black");
      }
    })
  },[])

  return (
    <div className='navbar' ref={navRef}>
      <div className="navbar-left">
      <img src={logo} alt="Logo netflix" />
       <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browse by Language</li>
        </ul>
      </div>
      <div className="navbar-right">
       <img src={searchIcon} alt="" className='icons'/>
       <p>Children</p>
       <img src={bellIcon} alt="" className='icons'/>
       <div className="navbar-profile">
       <img src={profileImg} alt="" className='profile' />
       <img src={caretIcon} alt="" className='' />
       <div className="dropdown">
        <p onClick={()=>{logout()}}>Sign Out Kerflix</p>
       </div>

       </div>

      </div>
      
    </div>
  )
}

export default Navbar
