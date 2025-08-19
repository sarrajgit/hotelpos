import { createContext, useContext, useState } from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom' 

import './App.css'
import Home from './pages/Home'
import Header from './components/header/Header'
import Nav from './components/header/Nav'
import FoodOrder from './pages/inhome/FoodOrder'
import Addfood from './pages/addFoodandRoom/Addfood'
import Addroom from './pages/addFoodandRoom/Addroom'
import Booked from './pages/booked/Booked'
import Visitors from './pages/visitors/Visitors'
import Dashboard from './pages/dashboard/Dashboard'
import Orders from './pages/orders/Orders'

export const BookDotNotContext=createContext()

function App() {
  const [count, setCount] = useState(0)
  const [editMark,setEditMark]=useState(false)
  return (
    <BrowserRouter>
     <Header/>
     <BookDotNotContext.Provider value={{editMark,setEditMark}} >
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/foodorder' element={<FoodOrder/>}/>
        <Route path='/addfood' element={<Addfood/>}/>
        <Route path='/addroom' element={<Addroom/>}/>
        <Route path='/booked' element={<Booked/>}/>
        <Route path='/visitors' element={<Visitors/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
        <Route path='/orders' element={<Orders/>}/>
      </Routes>
      </BookDotNotContext.Provider>
      {/* <Nav/> */}
    </BrowserRouter>
    
     
  )
}

export default App
