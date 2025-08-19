import React, { useEffect, useRef, useState } from 'react'
import Nav from '../../components/header/Nav'
import FoodCategory from './food/FoodCategory'
import Fooditems from './food/Fooditems'
import { useFetchCollection } from '../../hooks/useFetchCollection'
import { Provider } from 'react-redux'
import store from '../../redux/store'
import Biller from './bill/Biller'
import { MdOutlineFullscreen } from "react-icons/md";
import { MdOutlineFullscreenExit } from "react-icons/md";





export default function FoodOrder() {
 const [refresh,setRefresh]=useState(0)
  const [selectFood,setSelectFood]=useState([])
   const [ idd ,setIdd]=useState('')
 
   

  const removeItem = (idd) => {
    let id=Number(idd)
    const updatedItems = selectFood.filter((_, i) => i !== id);
    setSelectFood(updatedItems);
    setRefresh(prev=>prev+1)
  };



  const screenRef=useRef(null)
  const [dot,setDot]=useState('meal')
  const {documents:foods} =useFetchCollection('foods','foodid')

  const [toggleFullScreenButton,setToggleFullScreenButton]=useState('open')

  const openFullscreen = () => {
    const elem = screenRef.current;

    if (elem.requestFullscreen) {
      elem.requestFullscreen();
        setToggleFullScreenButton('close')
    } else if (elem.webkitRequestFullscreen) { 
      elem.webkitRequestFullscreen();
        setToggleFullScreenButton('close')
    } else if (elem.msRequestFullscreen) { 
      elem.msRequestFullscreen();
        setToggleFullScreenButton('close')
    }
  };

  const closeFullscreen = () => {
    if (document.exitFullscreen) {
      document.exitFullscreen();
      setToggleFullScreenButton('open')
    } else if (document.webkitExitFullscreen) { 
      document.webkitExitFullscreen();
      setToggleFullScreenButton('open')
    } else if (document.msExitFullscreen) { 
      document.msExitFullscreen();
      setToggleFullScreenButton('open')
    }
    
  };
  
  return (
    <>
    <div ref={screenRef}  className='h-[calc(100vh-82px)]  py-5 px-3 w-screen bg-[#1f1f1f] flex flex-row-reverse gap-2.5 relative  '>
      <div className='h-[50px] w-[50px]   absolute right-[7px] text-white bottom-[50px] flex gap-2.5 z-30'>
        {toggleFullScreenButton == 'open' ? <div onClick={openFullscreen} className='w-fit h-fit p-2 bg-[#2b2b2b]/50 hover:bg-[#2b2b2b] rounded-4xl cursor-pointer hover:scale-105'><MdOutlineFullscreen size={20}/></div>:
        <div onClick={closeFullscreen} className='w-fit h-fit p-2 bg-[#2b2b2b]/50 hover:bg-[#2b2b2b] hover:scale-105 rounded-4xl cursor-pointer'><MdOutlineFullscreenExit /></div>}
       
      </div>
        <Provider store={store}>
      <div className='w-[70%] h-full flex flex-col'>
        <FoodCategory setDot={setDot} dot={dot}/>
     
          <Fooditems 
          category={dot}
          setSelectFood={setSelectFood}
          setRefresh={setRefresh}/>
        
      </div>
      <div className='w-[30%] h-full '>
        <Biller
        selectFood={selectFood}
        setSelectFood={setSelectFood}
        idd={idd}
        setIdd={setIdd}
        removeItem={removeItem}
        refresh={refresh}
        setRefresh={setRefresh}
        />
      </div>
      </Provider>
    
   </div>
    <Nav/>
    </>
  )
}
