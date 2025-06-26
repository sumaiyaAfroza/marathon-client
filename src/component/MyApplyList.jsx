import React, { use } from 'react'
import { useLoaderData } from 'react-router'
import { AuthContext } from '../Context/AuthProvider'


const MyApplyList = () => {
  const {user} = use(AuthContext)
  
  const data = useLoaderData()
  console.log(data?.data)
  


  return (
    <div>
        <h1>my apply list</h1>
      
    </div>
  )
}

export default MyApplyList
