import React, { useContext } from 'react'
import './sidebar.css'
import { mycontext } from '../App'
import { Link } from 'react-router-dom'

const SideBar = () => {
  const {array,setarray,noteCount,compCount}=useContext(mycontext)
  return (
    <div className='sidebar'>
        <h1>Menu</h1>
        <label htmlFor="input"><i className="fa-solid fa-magnifying-glass"></i></label>
        <input type="text" name="" id="input" placeholder='Search'/>
        <div className="items">
          <ul>
            <li> <Link to="/"><i className="fa-solid fa-user"></i> Profile</Link></li>
            <li><Link to="/stickywall"><i className="fa-solid fa-clipboard-list"></i> Sticky Wall <span>{noteCount}</span></Link></li>
            <li><Link to="/completpage"><i className="fa-solid fa-check"></i>Completed <span>{compCount}</span></Link></li>
            <li> <Link to="/upcomming"><i className="fa-solid fa-angles-right"></i>Upcoming <span>0</span></Link></li>
          </ul>
        </div>
    </div>
  )
}

export default SideBar