import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../Context/AuthProvider';
import axios from 'axios';

const MyMarathonList = () => {
  const { user } = useContext(AuthContext); // ✅ useContext instead of use
  const [list, setList] = useState([]);


  useEffect(() => {
    const fetchList = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_SERVER}/marathons`);
        const filtered = res.data?.filter(item =>  item.email === user?.email);
        
        console.log(filtered)
        setList(filtered || []);
      } catch (error) {
        console.error('Error fetching marathon list:', error);
      }
    };

    if (user?.email) {
      fetchList();
    }
  }, [user?.email]); // ✅ More stable dependency

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">My Marathon List</h1>
      <div className="space-y-2">
        {
          list.length > 0 ? (
            list.map((data, idx) => (
              <div key={idx} className="p-3 border rounded shadow">
                <h2 className="text-lg font-semibold">{data.title}</h2>
                <p><strong>Date:</strong> {data.date}</p>
                {/* Add more info if needed */}
              </div>
            ))
          ) : (
            <p>No marathons found.</p>
          )
        }
      </div>
    </div>
  );
};

export default MyMarathonList;



// import React, { use, useEffect, useState } from 'react'
// import { AuthContext } from '../Context/AuthProvider'
// import axios from 'axios'


// const MyMarathonList = () => {
//   const {user}= use(AuthContext)
//   const [list,setList] = useState([])

//   useEffect(() => {
//     const allList = async ()=>{
//       const dataAxios = await axios.get(`${import.meta.env.VITE_SERVER}/marathons`)
//     console.log(dataAxios?.data)

//     const filterEmail = dataAxios.data?.filter(item => item.email === user?.email)
//     console.log(filterEmail)
//     setList(filterEmail)
//     } 
//     allList()
  
//   }, [user])
  
//   return (
//     <div>
//       <h1>lsit</h1>
//         <div>
//           {
//           list?.map(data => <h1>{data.title}</h1>)
//         }
//         </div>
      
//     </div>
//   )
// }

// export default MyMarathonList
