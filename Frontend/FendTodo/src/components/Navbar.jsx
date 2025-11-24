import React, { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import "../Style/Navbar.css";

const Navbar = () => {
  const navigate=useNavigate();
  
  const [login, setlogin] = useState(localStorage.getItem('login'));
  const logout=()=>{
    localStorage.removeItem('login')
    setlogin(null);
    setTimeout(()=>{
      navigate('/login')
    },0)
    
  }

  useEffect(()=>{
    const handlestorage=()=>{
      setlogin(localStorage.getItem('login'))
    }
    window.addEventListener('local-storage-change',handlestorage);

    return()=>{
      window.removeEventListener('local-storage-change',handlestorage)
    }

  },[])




  return (
    <nav className="navContainer">
      <h2 className="logo">React Todo</h2>

      <ul className="navLinks">
        {
          login ? <div>
            <li className="listitem"><Link to="/">Home</Link></li>
            <li className="listitem"><Link to="/add">Add Task</Link></li>
            <li className="listitem"><Link onClick={logout}>Logout</Link></li>
          </div> : null
        }
      </ul>
    </nav>
  );
};

export default Navbar;
