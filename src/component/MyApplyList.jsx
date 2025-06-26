import React, { useEffect, useContext, useState } from 'react';
import { AuthContext } from '../Context/AuthProvider';
import axios from 'axios';
import { FaCalendarAlt, FaUser, FaEdit, FaTrash } from 'react-icons/fa';

const MyApplyList = () => {
  const { user } = useContext(AuthContext);
  const [applyList, setApplyList] = useState([]);

  useEffect(() => {
    const fetchList = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_SERVER}/marathonRegister?email=${user.email}`);
        setApplyList(res?.data);
      } catch (error) {
        console.error('Error fetching marathon list:', error);
      }
    };

    if (user?.email) {
      fetchList();
    }
  }, [user?.email]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">My Applied Marathons</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white text-black rounded-lg overflow-hidden shadow">
          <thead>
            <tr className="bg-gray-100 text-sm uppercase text-left">
              <th className="px-6 py-4">Marathon</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Participant</th>
              <th className="px-6 py-4">Contact</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {applyList.length > 0 ? applyList.map((item, index) => (
              <tr key={index} className="border-b hover:bg-gray-50">
                <td className="px-6 py-4">
                  🏃‍♂️ {item.marathonTitle}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <FaCalendarAlt className="text-yellow-500" />
                    {item.marathonStartDate}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <FaUser className="text-orange-500" />
                    {item.firstName} {item.lastName}
                  </div>
                </td>
                <td className="px-6 py-4">{item.number}</td>
                <td className="px-6 py-4">
                  <div className="flex gap-4">
                    <button className="text-blue-500 hover:underline flex items-center gap-1">
                      <FaEdit /> Edit
                    </button>
                    <button className="text-red-500 hover:underline flex items-center gap-1">
                      <FaTrash /> Delete
                    </button>
                  </div>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="5" className="text-center py-6 text-gray-400">
                  No applications found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyApplyList;






// import React, { useEffect, useContext, useState } from 'react';
// import { AuthContext } from '../Context/AuthProvider'
// import axios from 'axios';


// const MyApplyList = () => {
//   const {user} = useContext(AuthContext)
//   const [applyList,setApplyList] = useState([])
   
//    useEffect(() => {
//     const fetchList = async () => {
//       try {
//         const res = await axios.get(`${import.meta.env.VITE_SERVER}/marathonRegister?email=${user.email}`);
//         console.log(res?.data)
//         setApplyList(res?.data)
//       } catch (error) {
//         console.error('Error fetching marathon list:', error);
//       }
//     };

//     if (user?.email) {
//       fetchList();
//     }
//   }, [user?.email]);
   


//   return (
//     <div>
       
      
//     </div>
//   )
// }

// export default MyApplyList
