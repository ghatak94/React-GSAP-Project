import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Agency from './pages/Agency'
import { Projects } from './pages/Projects'
import Navbar from './components/Navigation/Navbar'
import FullScreenNav from './components/Navigation/FullScreenNav'

const App = () => {
  return (
    <>
    <Navbar/>
    <FullScreenNav/>
    <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/agency' element={<Agency/>} />
        <Route path='/projects' element={<Projects/>} />
    </Routes>
    </>
  )
}

export default App