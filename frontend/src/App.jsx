import React from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import { Routes , Route } from 'react-router-dom'
import Opportunities from './pages/Opportunities'
import Help from './pages/Help'
import StartJourney from './pages/StartJourney'
import Auth from './pages/Auth'
import Footer from './components/Footer'
import AthleteDashboard from './pages/AthleteDashboard'
import CoachDashboard from './pages/CoachDashboard'
import AdminDashboard from './pages/AdminDashboard'

const App = () => {
  return (
    <div>
       <Navbar/>
       <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/opportunities' element={<Opportunities/>}/>
        <Route path='/helpCenter' element={<Help/>}/>
        <Route path='/startJourney' element={<StartJourney/>}/>
        <Route path='/auth' element={<Auth/>}/>
        <Route path='/athleteDashboard' element={<AthleteDashboard/>}/>
        <Route path='/coachDashboard' element={<CoachDashboard/>}/>
        <Route path='/adminDashboard' element={<AdminDashboard/>}/>
       </Routes>
       <Footer/>
    </div>
  )
}

export default App
