import React, { useEffect, useRef, useState } from 'react'
import { useFetchCollection } from '../../../hooks/useFetchCollection'
import { useFireStore } from '../../../hooks/useFireStore'
import { FaChevronLeft } from "react-icons/fa";


export default function Billl({selectFood,totalRef,refresh,selectFoods,selects,setItems}) {

  const {documents:tax}=useFetchCollection('tax','id')
  const {updateDocument}=useFireStore('tax')  

  const [taxes,setTaxes]=useState(false)

  let p=[]

  const [finalTotal,setFinalTotal]=useState(0)
  const [prices,setPrices]=useState([])
 let total=0
  
 useEffect(()=>{
  setPrices([])
  p=[]
 if(totalRef){
  for(let i=0;i<totalRef.children.length ; i++){
    let q=totalRef.children[i].children[0].children[1].children[1].lastChild.wholeText
    let w=Number(q.split('.')[1])
    p.push(w)
   
     total=p.reduce((acc, curr) => acc + curr, 0);
  }
}


setFinalTotal(total)
 
 },[refresh])


 const taxRef=useRef(null)
const [taxNumber,setTaxNumber]=useState('')
async function handleOpenTax(e){
  setTaxes(true)
  await setTaxNumber(taxRef.current.innerText)
  
}
function handleEditTax(e){
  setTaxes(false)
  console.log(taxNumber.split('%')[0]);
  let texa=taxNumber.split('%')[0]
  updateDocument('T6RgSWibQLoW83qDv4Qg',{tax:texa,id:1})
  
}
 const [cardOrCash,setCadorCash]=useState('')
 const [nextPage,setNextPage]=useState(false)
 const [paid,setPaid]=useState()
function handleCash(){
  if(cardOrCash == 'cash'){
    setNextPage(true)
  }
}

const {addDocument}=useFireStore('orders')
const subtotalRef=useRef(null)
const taxRefEl=useRef(null)
const totalREf=useRef(null)
const finalTotalRef=useRef(null)
const paidRef=useRef(null)
const[refresh1,setRefresh1]=useState(0)
useEffect(()=>{

},[refresh1,refresh])

async function handleFinish(){
  
  let productTotal=subtotalRef.current.innerText
  let tax=totalREf.current.innerText
  let finalTotal=finalTotalRef.current.innerText
  let paids=`Rs.${paid}.00`
  if(paid==''){
    return 
  }else{
   setItems({productTotal:productTotal,tax:tax,finalTotal:finalTotal,paid:paid});
     console.log({productTotal:productTotal,tax:tax,finalTotal:finalTotal,paid:paid});
     
  setTimeout(() => {
    window.location.reload();
  },1000 );
  }
 
}
  
  return (
     <div className='h-[300px] w-full border-t relative  border-gray-400/10 p-2'>
    {/* {finalTotal} */}
    <div className='w-full h-fit flex justify-end mb-2  '>
      {/* <h1 className='font-bold text-[0.8rem] text-white/50 '>Total</h1> */}
      <h1 ref={subtotalRef}  className='font-semibold text-white'>Rs.{finalTotal}.00</h1>
    </div>
    <div className='w-full h-fit flex justify-between mb-2  '>
    {taxes ? <div className='h-[27px] w-full flex gap-2 items-center'>
      {taxNumber ? <input value={taxNumber} onChange={(e)=>setTaxNumber(e.target.value)}   type="number" className='h-full [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none w-[45px] bg-[#2b2b2b] focus:outline-none text-white text-right text-xs px-1' />:null}
      <button onClick={handleEditTax}  className='bg-orange-400/50 hover:bg-orange-400 cursor-pointer px-2 h-fit text-white text-[0.9rem] rounded-[3px]'>add</button>
    </div>:<h1 onClick={(e)=>handleOpenTax(e)}   className='font-bold text-[0.8rem] text-white/50 flex gap-1'>Tax 
        {tax &&
        tax.map(taxx=>{
          return <p ref={taxRef} id={tax.id} >{!taxx.tax? 0 :taxx.tax }%</p>
        })}
      </h1> }
      
      {tax&&
      tax.map(taxx=>{
        return <h1 ref={totalREf}  className='font-semibold text-white'>Rs.{Math.round(finalTotal * ((Number(taxx.tax))/100))}.00</h1>
      })}
    </div>
    <div className='w-full h-fit flex justify-between mb-1  '>
      <h1 className='font-bold text-[0.8rem] text-white/90 '>Total</h1>
      {tax&&
      tax.map(taxx=>{
        return  <h1 ref={finalTotalRef} className='font-semibold text-orange-400/80'>Rs.{finalTotal+(Math.round(finalTotal * (Number(taxx.tax)/100)))}.00</h1>
      })}
    
    </div>
     <div className='w-full h-[40px]  flex gap-9 items-center justify-center mt-2 '>
      <div onClick={()=>setCadorCash('cash')}  className={`cursor-pointer  w-[40%] h-full bg-[#2b2b2b] flex items-center justify-center text-[1.1rem] ${ cardOrCash=='cash'?  "border-2 border-amber-300": '.'}   text-white/50 font-semibold rounded-lg `}> Cash</div>
      <div onClick={()=>setCadorCash('card')}  className={`w-[40%] h-full bg-[#2b2b2b] flex items-center  ${ cardOrCash=='card'?  "border-2 border-amber-300": '.'}   justify-center text-[1.1rem] cursor-pointer text-white/50 font-semibold rounded-lg `}>Card</div>
     </div>
     <div className='w-full h-[40px] mt-3'>
      <button onClick={handleCash}  className={`w-full h-full hover:bg-orange-500 bg-orange-500/70 cursor-pointer  rounded-lg     text-white font-semibold`}>Pay</button>
     </div>
     { nextPage?  <div className='w-full h-full bg-[#2b2b2b] absolute top-0 left-0 p-2'>
      <div className='w-full h-fit flex justify-between mb-2  '>
      <h1 className='font-bold text-[0.8rem] text-white/90 '>Total</h1>
      {tax&&
      tax.map(taxx=>{
        return  <h1 className='font-semibold text-white'>Rs.{finalTotal+(Math.round(finalTotal * (Number(taxx.tax)/100)))}.00</h1>
      })}
    
    </div>
    <div className='w-full h-fit flex justify-between mb-2  '>
      <h1 className='font-bold text-[0.8rem] text-white/90 '>Pay</h1>
    <input value={paid} onChange={(e)=>setPaid(e.target.value)}  type="number" name="" id="" className='[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none focus:outline-none bg-[#3a3737] text-right p-1 text-white font-semibold text-[0.8rem]'/>
    
    </div>
     <div className='w-full h-fit flex justify-between mb-2  '>
      <h1 className='font-bold text-[0.8rem] text-white/90 '>Balance</h1>
      {tax&&
      tax.map(taxx=>{
        return   <h1 ref={paidRef}  className='font-semibold text-orange-400  '>Rs.{Number(paid)-(finalTotal+(Math.round(finalTotal * (Number(taxx.tax)/100))))<0 ? 0 :Number(paid)-(finalTotal+(Math.round(finalTotal * (Number(taxx.tax)/100))))}.00</h1>
      })}
    
    </div>
    <div className='h-fit w-full flex mt-12 gap-2.5'>
      <button onClick={()=>setNextPage(false)} className=' p-2 px-5 w-fit h-[40px] hover:bg-orange-500 bg-orange-500/70 cursor-pointer  rounded-[5px]     text-white font-semibold'><FaChevronLeft /></button>
       <button onClick={handleFinish}    className={`w-full h-[40px] hover:bg-orange-500 bg-orange-500/70 cursor-pointer  rounded-lg     text-white font-semibold`}>Pay</button>
    </div>
     </div>:null}
     
     </div>        
  )
}
