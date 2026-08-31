import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signupHandler } from '../functions/signupHandler';

function Signup() {
    const [signupvalues,setSignupvalues]=useState({
        name:'',
        email:'',
        password:''
    })
    const navigate=useNavigate()
    const token=localStorage.getItem('token')
  
  if (token) {
    setTimeout(() => {
        navigate("/home")
    }, 10);
  }

    const changeHandler=(e)=>{
        const{name, value}=e.target;
        const copyvalue={...signupvalues};
        copyvalue[name]=value;
        setSignupvalues(copyvalue);
    }
    
    
    const submitHandler=async(e)=>{
        e.preventDefault()
       await signupHandler(signupvalues)
        setTimeout(() => {
           navigate('/home') 
        }, 1000);
        
    }
  return (
    <div className='container'>
        <h3>Signup</h3>
        <form action="" method="post" onSubmit={submitHandler}>
            <label htmlFor="name">name</label>
            <input type="text" name='name' required onChange={changeHandler} />
            <label htmlFor="email">email</label>
            <input type="email" name="email"required onChange={changeHandler}/>
            <label htmlFor="password">password</label>
            <input type="password" name="password" required onChange={changeHandler}/>
            <button type="submit">submit</button>
            <button type="reset">reset</button>
            
        </form>
        <p>Already haven an account?<Link to="/login">login</Link></p>
    </div>
  )
}

export default Signup