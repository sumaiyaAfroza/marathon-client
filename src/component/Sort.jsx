import React, { use, useEffect, useState } from 'react'
import { AuthContext } from '../Context/AuthProvider'
import axios from 'axios'
import SingleMarathon from './SingleMarathon'

const Sort = () => {
    const {user} = use(AuthContext)

    const [item,setItem] = useState([])
    
    useEffect(()=>{
      const fetchSortItem = async ()=>{
        try {
          const response = await axios.get(`${import.meta.env.VITE_SERVER}/marathons?sort=date-desc&limit=6`);
          const sorted = response.data.sort((a,b)=> b.createdAt.localeCompare(a.createdAt));
          setItem(sorted.slice(0,6))
        } catch (error) {
          console.log(error)
        }
      }
      fetchSortItem()
    },[])

  return (
    <div className='grid grid-cols-3 gap-4'> 
      {
        item.map(data => <SingleMarathon data={data}></SingleMarathon> )
      }
      
    </div>
  )
}

export default Sort
