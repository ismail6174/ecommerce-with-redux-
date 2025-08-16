import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Cards from './Components/Cards'
import Header from './Components/Header'
import Navbar from './Components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './Components/Home'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
<Routes>

<Route path='/' element={<Home/>}/>


</Routes>

{/* <Navbar/> */}
    {/* <Header/> */}
   {/* <Cards/> */}
    </>
  )
}

export default App
