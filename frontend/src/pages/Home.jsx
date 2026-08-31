import React from 'react'
import { useNavigate } from 'react-router-dom';

function Home() {
    const name=localStorage.getItem('name')
    const token= localStorage.getItem("token")
    const navigate=useNavigate()
    
    if (!token) {
        setTimeout(() => {
            navigate("/login")
        }, 10);
        
    }

    const logoutHandler=()=>{
        localStorage.clear()
        setTimeout(() => {
            navigate("/login")
        }, 1000);
        
    }
    
  return (
    <div>
       <div className="home"><span >Home</span>
        <button className='logout'onClick={logoutHandler}>Log Out</button>
       </div>  
       <marquee behavior="" direction="">Welcome to the website <b>{name}</b></marquee>
    </div>
  )
}

export default Home