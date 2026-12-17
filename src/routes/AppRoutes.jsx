import React from 'react'
import{BrowserRouter,Routes,Route} from "react-router-dom"
import NavBar from '../components/NavBar'
import Footer from '../components/Footer'
import HomePage from '../pages/HomePage'
import AboutPage from '../pages/AboutPage'
import LoginPage from '../pages/LoginPage'
import ServicePage from '../pages/ServicePage'

const AppRoutes = () => {
  return (
<BrowserRouter>

<NavBar/>

<Routes>
<Route path='/' element={<HomePage/>}/>
<Route path='/contact' element={<AboutPage/>}/>
<Route path='/login' element={<LoginPage/>}/>
<Route path='/service' element={<ServicePage/>}/>



</Routes>

<Footer/>

</BrowserRouter>      
  )
}

export default AppRoutes
