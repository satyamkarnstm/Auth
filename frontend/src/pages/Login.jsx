import React, { useState } from 'react'
import { errorMessage, successMessage } from '../toast';
import { Link, useNavigate } from 'react-router-dom';
import { loginHandler } from '../functions/loginFunction';

function Login() {
  const  [loginvalues,setloginValues]=useState({
    email:'',
    password:'',
 });
  const navigate=useNavigate()
  const token=localStorage.getItem('token')

  if (token) {
    setTimeout(() => {
        navigate("/home")
    }, 10);
  }
  
  const changeHandler=(e)=>{
    const{name,value}=e.target;
    const copyValues={...loginvalues};
    copyValues[name]=value;
    setloginValues(copyValues);
 }

 const submitHandler=async(e)=>{
    e.preventDefault()
   await loginHandler(loginvalues)
    setTimeout(() => {
        navigate('/home')
    }, 1000);
 }
  return (
    <div className='container'>
        <h3>Login</h3>
        <form action="" method="post" onSubmit={submitHandler}>
            <label htmlFor="email">email</label>
            <input type="email" name="email"required onChange={changeHandler}/>
            <label htmlFor="password">password</label>
            <input type="password" name="password" required onChange={changeHandler}/>
            <button type="submit">submit</button>
            <button type="reset">reset</button>
            
        </form>
        <p>haven't an account?<Link to="/signup">signup</Link></p>
    </div>
  )
}

export default Login