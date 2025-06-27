import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../Context/AuthProvider';
import axios from 'axios';
import { FaEdit, FaTrash } from 'react-icons/fa';
import Swal from 'sweetalert2';

const MyMarathonList = () => {
  const { user } = useContext(AuthContext);
  const [list, setList] = useState([]);
  

  useEffect(() => {
    const fetchList = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_SERVER}/marathons`);
        const filtered = res.data?.filter(item => item.email === user?.email);
        setList(filtered || []);
      } catch (error) {
        console.error('Error fetching marathon list:', error);
      }
    };

    if (user?.email) {
      fetchList();
    }
  }, [user?.email]);

  const handleDelete = async (id) => {
  Swal.fire({
    title: 'Are you sure?',
    text: "You won't be able to undo this!",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Yes, delete it!'
  }).then(async (result) => {
    if (result.isConfirmed) {
      try {
        await axios.delete(`${import.meta.env.VITE_SERVER}/deleteMarathon/${id}`);
  // ✅ Remove from UI
        setList(prev => prev.filter(item => item._id !== id));
        
        // Optional: success message
        Swal.fire(
          'Deleted!',
          'Your registration has been deleted.',
          'success'
        );

      } catch (error) {
        console.log('Delete error:', error);
        Swal.fire(
          'Failed!',
          'Something went wrong. Try again later.',
          'error'
        );
      }
    }
  });
};

 


  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Your Created Marathons</h1>

      <div className="overflow-x-auto rounded-lg shadow-lg">
        <table className="min-w-full text-left bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
          <thead className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 uppercase text-sm">
            <tr>
              <th className="px-6 py-4 border"></th>
              <th className="px-3  py-2 border">Marathon Title</th>
              <th className="px-6 py-4 border">Date</th>
              <th className="px-6 py-4 border">Distance</th>
              <th className="px-6 py-4 border">Location</th>
              <th className="px-6 py-4 border">Actions</th>
            </tr>
          </thead>

          <tbody className="text-gray-800 dark:text-gray-100">
            {list.length > 0 ? (
              list.map((data, idx) => (
                <tr
                  key={idx}
                  className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                >
                  <td className=" border  text-center">{idx + 1}</td> {/* ✅ Serial */}
                  <td className=" p border">{data.title}</td>
                  <td className=" border">{data.marathonStartDate}</td>
                  <td className=" border">{data.distance}</td>
                  <td className=" border">{data.location}</td>
                  <td className=" border flex flex-col gap-2 items-center">
                    <button className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white px-2 py-1 rounded text-sm">
                      <FaEdit /> Update
                    </button>
                    <button onClick={()=>handleDelete(data._id)} className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded text-sm">
                      <FaTrash /> Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center px-6 py-6 text-gray-400">
                  No marathons found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyMarathonList;










// import React, { useEffect, useState, useContext } from 'react';
// import { AuthContext } from '../Context/AuthProvider';
// import axios from 'axios';

// const MyMarathonList = () => {
//   const { user } = useContext(AuthContext); // ✅ useContext instead of use
//   const [list, setList] = useState([]);


//   useEffect(() => {
//     const fetchList = async () => {
//       try {
//         const res = await axios.get(`${import.meta.env.VITE_SERVER}/marathons`);
//         const filtered = res.data?.filter(item =>  item.email === user?.email);
        
//         console.log(filtered)
//         setList(filtered || []);
//       } catch (error) {
//         console.error('Error fetching marathon list:', error);
//       }
//     };

//     if (user?.email) {
//       fetchList();
//     }
//   }, [user?.email]); // ✅ More stable dependency

//   return (
//     <div className="p-4">
//       <h1 className="text-xl font-bold mb-4">My Marathon List</h1>
//       <div className="space-y-2">
//         {
//           list.length > 0 ? (
//             list.map((data, idx) => (
//               <div key={idx} className="p-3 border rounded shadow">
//                 <h2 className="text-lg font-semibold">{data.title}</h2>
//                 <p><strong>Date:</strong> {data.date}</p>
//                 {/* Add more info if needed */}
//               </div>
//             ))
//           ) : (
//             <p>No marathons found.</p>
//           )
//         }
//       </div>
//     </div>
//   );
// };

// export default MyMarathonList;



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
