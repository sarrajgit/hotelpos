import React, { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { IoClose } from "react-icons/io5";
import { RiResetLeftFill } from "react-icons/ri";
import { useFireStore } from '../../../hooks/useFireStore';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../../firebase/config';

export default function EditfoodModel({setEditModel,editeItem}) {

  const {updateDocument} = useFireStore('foods')

    const [foodid,setFoodId]=useState('')
    const [foodname,setFoodName] = useState('')
    const [category,setCategory] = useState('')
    const [availablefrom,setAvailableFrom] = useState('')
    const [availableto,setAvailableTo] = useState('')
    const [pricemedium,setPricemMdium] = useState('')
    const [pricelarge,setPriceLarge] = useState('')


    const [editItemDetails,setEditIemDetails] = useState(null)
  useEffect(()=>{
     const fetchDocument = async () => {
      try {
        const docRef = doc(db, 'foods', editeItem);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            setEditIemDetails(docSnap.data());
        
            
          setFoodId(docSnap.data().foodid)
          setFoodName(docSnap.data().foodname)
          setCategory(docSnap.data().category)
          setAvailableFrom(docSnap.data().availablefrom)
          setAvailableTo(docSnap.data().availableto)
          setPricemMdium(docSnap.data().pricemedium)
          setPriceLarge(docSnap.data().pricelarge)

        } else {
          console.log('No such document!');
        }
      } catch (err) {
        console.log(err.message);
      } finally {
        // setLoading(false);
      }
    };

    fetchDocument();
  },[])
    


    function handleSubmit(e){
        if(foodid =='' || foodname =='' || availablefrom =='' ||availableto==''|| pricemedium=='' || pricelarge =='' || category=='' ){
          alert('Field Missing')
          return
        }
        e.preventDefault()
        // console.log({foodid,foodname,availablefrom,availableto,pricemedium,pricelarge,category});
        updateDocument(editeItem,{foodid,foodname,availablefrom,availableto,pricemedium,pricelarge,category})

        setEditModel(false)
    }

        

    function handleReset(e){
        // e.preventDefault()
        setFoodId('')
        setFoodName('')
        setAvailableFrom('')
        setAvailableTo('')
        setPriceLarge('')
        setPricemMdium('')
        setCategory('')
    }


  return (
    <div className='fixed inset-0 bg-black/60 z-20 flex items-center justify-center overflow-auto'>
      <motion.div
        initial={{opacity:0 ,scale:0.9}}
        animate={{opacity:1,scale:1}}
        exit={{opacity:0,scale:0.9}}
        transition={{duration:0.3,ease:'easeInOut'}}
        className='bg-[#262626] p-6 rounded-lg shadow-lg min-w-96 '
        >
        <div className='text-white w-full h-fit flex justify-end '>
          
          
          <div onClick={()=>setEditModel(false)} className='cursor-pointer opacity-50 hover:opacity-100 text-xl'>
            <IoClose /></div>
       
        </div>


        <form onSubmit={handleSubmit} className='space-y-4 mt-10'>
          <div className='flex gap-2.5'>
           <div>
            <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              FoodID
            </label>
            <div className='flex items-center rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              <input type="text" value={foodid} onChange={(e)=>setFoodId(e.target.value)} className='bg-transparent flex-1 text-white focus:outline-none' required  />
            </div>
            
           </div>
            <div>
            <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Food Name
            </label>
            <div className='flex items-center rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              <input type="text" value={foodname} onChange={(e)=>setFoodName(e.target.value)} className='bg-transparent flex-1 text-white focus:outline-none' required  />
            </div>
            
           </div>
           <div>
            <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Category
            </label>
            <div   className='flex items-center rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              {/* <input type="text" className='bg-transparent flex-1 text-white focus:outline-none' required  /> */}
              <select value={category} onChange={(e)=>setCategory(e.target.value)}   className='bg-transparent flex-1 w-full text-white focus:outline-none'>
                <option value="">Select Category</option>
                <option value="meal"  className='bg-[#1f1f1f]'>Meal</option>
                 <option value="drink" className='bg-[#1f1f1f]'>Drink</option>
                 <option value="fastfood" className='bg-[#1f1f1f]'>Sweets</option>
                 <option value="fastfood" className='bg-[#1f1f1f]'>Fast Food</option>
              </select>
            </div>
            
           </div>
           
          </div>
          <div className='flex gap-2.5'>
           <div>
             <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Available From
            </label>
            <div className='flex items-center rounded-lg p-4 px-4 bg-[#1f1f1f]'>
            
              <input type="time" value={availablefrom} onChange={(e)=>setAvailableFrom(e.target.value)} className='bg-transparent flex-1 text-white focus:outline-none' required  />
            </div>
           </div>
           <div>
             <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Available To
            </label>
            <div className='flex items-center rounded-lg p-4 px-4 bg-[#1f1f1f]'>
             
              <input type="time"  value={availableto} onChange={(e)=>setAvailableTo(e.target.value)}className='bg-transparent flex-1 text-white focus:outline-none' required  />
            </div>
           </div>
            
           </div>
           <div className='flex gap-2.5'>
           <div>
             <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Price Medium
            </label>
            <div className='flex items-center rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              <input type="number" value={pricemedium} onChange={(e)=>setPricemMdium(e.target.value)} className='bg-transparent flex-1 text-white focus:outline-none' required  />
            </div>
           </div>
           <div>
             <label htmlFor="" className='block p-1 text-white mb-2 text-sm font-medium'>
              Price Large
            </label>
            <div className='flex items-center rounded-lg p-4 px-4 bg-[#1f1f1f]'>
              <input type="number" value={pricelarge} onChange={(e)=>setPriceLarge(e.target.value)}className='bg-transparent flex-1 text-white focus:outline-none' required  />
              
            </div>
           </div>
           
            
           </div>
           <div className='flex gap-5 mt-10'>
                        <button  onClick={handleReset}  className=' cursor-pointer w-[50px] h-[50px] flex items-center justify-center  rounded-4xl text-white'><RiResetLeftFill size={25}/></button>
                      <button  onClick={handleSubmit} type='submit' className=' cursor-pointer btn bg-lime-500/50 w-[90%] h-[50px] rounded-lg font-extrabold text-[#fbfbfb] hover:bg-lime-500/40'>Add</button>
                    
                    </div>
    
        </form>

      </motion.div>
    </div>
  )
}
