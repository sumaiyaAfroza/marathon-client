import React, { use, useEffect, useState } from 'react'
import { AuthContext } from '../Context/AuthProvider'
import { useParams } from 'react-router'
import axios from 'axios'

const RegisterMarathon = () => {
    const {user} = use(AuthContext)
    const {id} = useParams()
    console.log(id)
    const [item,setItem] = useState({})
    const {title,startRegDate} = item


    useEffect(()=>{
        axios.get(`${import.meta.env.VITE_SERVER}/marathonRegister/${id}`)
        .then(res => {
            console.log(res.data)
            setItem(res.data)
        })
    },[id])

  return (
    <div>
        <form>
            <input className='input' type="text" readOnly defaultValue={user.email} />
            <input className='input'  type="text" readOnly defaultValue={title} />
            <input className='input'  type="text" readOnly defaultValue={startRegDate} />
            <input className='input'  type="text" placeholder='First name' />

        </form>
      
    </div>
  )
}

export default RegisterMarathon
