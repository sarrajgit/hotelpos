import React from 'react'
import Nav from '../../components/header/Nav'
import Order from './order/Order'
import { useFetchCollection } from '../../hooks/useFetchCollection'

export default function Orders() {
    const {documents:visitors}=useFetchCollection('visitors','createdAt')
 
  return (
  <div className='h-[calc(100vh-82px)] w-screen flex  flex-col bg-[#1f1f1f]'>
      <div className='h-full w-full  flex flex-wrap content-start gap-5 mx-auto p-5 '>
      {
        visitors &&
        visitors.map((visitor,i)=>{
          return <Order visitor={visitor} key={visitor.id} />
        })
      }
      </div>
      <Nav/>
    </div>
  )
}
