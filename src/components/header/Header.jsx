import React from 'react'

export default function Header() {
  return (
<header className='flex justify-between item-center bg-[#1a1a1a] py-1 px-8'>

       <div className='flex'>
        <div>LOGO</div>
        <h1 className='text-white'>Hotel</h1>
       </div>

       <div className='flex gap-2.5'>
        <div className='h-[35px] w-[35px] bg-white rounded-4xl'>

        </div>
        <div>
          <p className='text-white'>Eren Yeager</p>
          <p className='text-white/40'>Admin</p>
        </div>
       </div>
        
    </header> 
     )
}
