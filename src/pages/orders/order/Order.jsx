import React, { useEffect, useState } from 'react'
import { getFirestore, collection, query, where, getDocs, orderBy } from "firebase/firestore";
import { useFetchCollection } from '../../../hooks/useFetchCollection'
import moment from 'moment';
import Print from './Print';
import { db } from '../../../firebase/config';
import { IoIosArrowDown } from "react-icons/io";


export default function Order({visitor}) {
const [model,setModel]=useState(false)
const [orders, setOrders] = useState([]);

useEffect(()=>{
  
  
  async function fetch(){
    const q=await query(
        collection(db,'orders'),
        where('checkProof','==',visitor.proof),
        // orderBy('createdAt', 'desc')
    )
    const querSnapShot = await getDocs(q)
    const result = querSnapShot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));
      setOrders(result)
      
  }
  fetch()
},[visitor])

// if(orders){
//   for()
// }

const [show,setShow]=useState(false)
function handleShow(){
  console.log('clicked');
  setShow(prev=>!prev)
}

 return(
    <div  onClick={()=>setModel(true)}  className='w-[32%] relative  px-6 flex  h-[80px] bg-[#2b2b2b]/50 rounded-lg p-1 cursor-pointer hover:bg-[#2b2b2b]'  >
    <div className='p- flex justify-between w-full ' >
       {visitor &&
       <div>     
       <h1 className='text-white font-semibold' >{visitor.firstname} {visitor.lastname}</h1>
       <h1 className='text-white/50 text-[0.8rem]' >{visitor.proof} </h1>
       </div>  
       }
       <div className='mt-3 text-white/30 hover:text-white'><IoIosArrowDown onClick={handleShow} size={30}/></div>
    </div>
    {/* Bill  */}
      {show ? <div className='w-full absolute overflow-auto left-0 top-[70px] z-100 h-[600px] rounded-b-lg  bg-[#2b2b2b] flex flex-col gap-2 px-1 py-2'>
        {orders&&
        orders.map((order,i)=>{
          return(
            <div className='w-full h-fit p-2 rounded-lg shadow-2xs  bg-[#272525]' key={i} id={order.id}  >
            <small className='w-full justify-end flex mb-2 pr-1'><i className='text-white/50 pl-1 '>{moment(order.createdAt.toDate()).calendar()}</i></small>
            {order.orderss.map((orde,i)=>{
              return( 
              <div className='h-fit w-full px-3 py-1 mb-2 text-[0.8rem] bg-[#2e2a2a]'>
                <div className='h-fit w-full flex justify-between '><h1 className='text-white'>{orde.name}</h1> <h1 className='text-white/50'>Rs.{orde.price}.00</h1></div>
                <div className='h-fit w-full flex justify-between'>
                  <h1 className='text-[0.8rem] text-white font-semibold'>X{orde.count}</h1>
                  <h1 className='text-white'>Rs{orde.total}.00</h1>
                </div>
                {/* <hr className='text-xs text-white/5'/> */}
              </div>
              
            )
            })}
            <div className='w-full h-fit px-3 border-t- text-white text-[0.8rem] border-white/30 '>
              <div className='h-fit w-full flex justify-end font-semibold'><h1 className='text-[0.8rem]'>{order.items.productTotal}</h1></div>
              <div className='flex w-full h-fit justify-between font-semibold'>
                <h1>Tax</h1>
                <h1>{order.items.tax}</h1>
              </div>
              <div className='flex w-full h-fit justify-between font-bold'>
                <h1>Total</h1>
                <h1 className='text-orange-400'>{order.items.finalTotal}</h1>
              </div>
              <div></div>
            </div>
        {/* <hr className='text-gray-400/50 mt-5' /> */}
        </div>
          )
        })}
        

      </div> : null}
    </div>
  )
}

