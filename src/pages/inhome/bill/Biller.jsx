import React, { use, useEffect, useRef, useState } from 'react'
import { useSelector } from 'react-redux'
import Billl from './Billl';
import { TiDeleteOutline } from "react-icons/ti";
import { div } from 'motion/react-client';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../../firebase/config';
import { useFireStore } from '../../../hooks/useFireStore';


export default function Biller({selectFood,setSelectFood,idd,setIdd,removeItem,refresh,setRefresh}) {

    const {addDocument}=useFireStore('orders')

    const cardData=useSelector(state=>state.card)
    const totalRef=useRef(null)
    const [total,setTotal]=useState([])
    const [visitor,setVisitor]=useState('')

    const [checkProof,setCheckProof]=useState('')
    async function handlecheck(e){
        setVisitor('')
        setCheckProof(e.target.value)
         const q = query(collection(db, "visitors"), where("proof", "==", e.target.value));
        const querySnapshot = await getDocs(q);
        querySnapshot.forEach((doc) => {
        let timestamp=doc.data().createdAt.toDate()
        setVisitor(doc.data())
        
  })

    }

    const [selectFoods,setSelectFoods]=useState({})
    const [items,setItems]=useState('')
        let selects=[]
    async function handleSubmit(e){
        e.preventDefault()
        if(visitor){
         
            // setSelectFoods([])
            selects=[]
            // all Here
            for(let i=0;i<totalRef.current.children.length;i++){
                let name=(totalRef.current.children[i].children[0].children[0].children[0].innerText);
                let price=(totalRef.current.children[i].children[0].children[0].children[1].innerText).split('.')[1];
                let count=(totalRef.current.children[i].children[0].children[1].children[0].children[1].children[0].value);
                let total=(totalRef.current.children[i].children[0].children[1].children[1].innerText).split('.')[1];
                let obj={name,price,count,total}
                await selects.push(obj)
                // setSelectFoods(prev=>[...prev,obj])
                
                
            }
            await addDocument({orderss:selects,items,checkProof})
            
            return
        }else{
            alert('Please Register Visitor')
        }
    }


  return (
    <div className='h-[93%] w-full bg-[#1b1a1a] rounded-[10px] flex flex-col'>
        <form onSubmit={handleSubmit}  className='w-full h-full flex flex-col'>
        <div className='h-[60px] w-full bg-[#161414] rounded-tl-[10px] rounded-tr-[10px] flex items-center justify-between px-5 text-white text-[1rem]'>
            <label htmlFor=""></label>
            <div className='bg-[#2e2c2c] w-fit rounded-[4px]'>
                <input value={checkProof} onChange={handlecheck}   type="number" className={`text-[0.8rem] font-semibold text-right  [&::-webkit-inner-spin-button]:appearance-none  w-[150px] h-[30px] bg-transparent ${visitor ? 'ring-2' : "."} ring-green-500 rounded-[5px]  flex-1 text-white focus:outline-none px-1`} required  />
            </div>
            
            
        </div>
          <div ref={totalRef}  className='h-full w-full rounded-bl-[10px] rounded-br-[10px] p-2 overflow-auto scrollbar-hidden flex flex-col gap-1' >
 {selectFood &&
             selectFood.map((slel,i)=>{
                return <Bill sl={slel} id={i} setIdd={setIdd} key={i}  setSelectFood={setSelectFood} 
                removeItem={removeItem} 
                setRefresh={setRefresh}
                total={total}
                setTotal={setTotal}
                />
             })}
          </div>
            

       <Billl selectFood={selectFood}
       totalRef={totalRef.current}
       refresh={refresh}
       total={total}
       setTotal={setTotal}
       selectFoods={selectFoods}
       selects={selects}
       setItems={setItems}
       />
       
        </form>
    </div>
  )
}


// * Nonononononon

export function Bill({sl,id,setIdd,setSelectFood,removeItem,setRefresh,total,setTotal}){
    const[count,setCount]=useState(1)
    const [subTotal,setSubTotal]=useState(Number(sl.b))
    
    function setId(e){
        setIdd(e.target.id)
        let id=e.target.id
        removeItem(id)
    }

  function handleIncrease(e){

    setCount(prev => prev + 1)
    setSubTotal(prev=>prev + Number(sl.b))
    
    setRefresh(prev=>prev+1)
    
  }
  function handleDecrease(){
    
     if(count == 1){
        return
    }else{
        setCount(prev=>prev - 1)
        setSubTotal(prev=>prev - Number(sl.b))
            setRefresh(prev=>prev+1)

    }
  }
    
    return(
         
        
             <div id={id} className='min-h-[100px] w-full bg-[#312f2f] flex text-white rounded-lg'>
               <div className='w-full h-full flex flex-col'>
                 <div className='h-1/2 w-full flex justify-between px-3 py-1 text-white'>
                    <h1 className='text-[0.8rem] font-bold'>{sl.a}</h1>
                    
                    <div className='text-[0.8rem] font-bold'>Rs.{sl.b}.00
                        
                    </div>
                   
                </div>
                <div className='h-1/2 w-full px-3 flex items-center justify-center'>
                <div className='w-full h-full flex items-center' >
                    <div id={id} onClick={handleDecrease} className='w-[30px] h-[30px] bg-amber-950/50 text-white text-3xl flex items-baseline-last justify-center cursor-pointer' >-</div>
                    <div className='w-[30px] h-[30px] bg-amber-950/50 text-white text-[0.7rem] text-center' >
                        <input value={count}  type="number" className='[&::-webkit-inner-spin-button]:appearance-none  h-full  w-[30px] border-none focus:outline-none text-right' />
                    </div>
                    <div id={id}  className='w-[30px] h-[30px] bg-amber-950/50 50 text-white text-3xl flex items-baseline-last justify-center cursor-pointer' onClick={handleIncrease} >+</div>
                </div>
                    <h1 className='w-full text-right text-[0.8rem] font-bold text-white'>Rs.{subTotal}.00</h1>
                    {/* {setSubTotal(count*sl.b)} */}
                </div>
               </div >
               <div id={id} onClick={setId}   className='w-[30px] h-full bg-gray-600/20 hover:bg-gray-600/50 flex items-center justify-center'>
                   <TiDeleteOutline size={20} id={id} onClick={setId} />
               </div>
            </div>
       
     
    )
}   