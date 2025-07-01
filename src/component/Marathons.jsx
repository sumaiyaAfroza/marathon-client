import React from 'react'
import { useLoaderData } from 'react-router'
import SingleMarathon from './SingleMarathon'


const Marathons = () => {
  
  const marathonData = useLoaderData()
  console.log(marathonData)

  return (
    <div>

    <div className='grid grid-cols-3 gap-4'>
      {
        marathonData.data.map(data=> 
           <SingleMarathon key={data._id} data={data}></SingleMarathon>
           
        )
      } 
    </div>
    </div>
    
  )
}
export default Marathons
