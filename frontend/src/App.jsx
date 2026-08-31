import { useState } from 'react'
import './App.css'
import{Route,Routes,Navigate} from 'react-router-dom'
import {ToastContainer} from 'react-toastify'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Home from './pages/Home'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
    <Routes>
      <Route path='/' element={<Navigate to='/login'/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/home' element={<Home/>}/>
    </Routes>
    <ToastContainer/>
    </div>
    </>
  )
}

export default App
