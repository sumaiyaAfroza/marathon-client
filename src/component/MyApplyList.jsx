import React, { useEffect, useContext, useState } from 'react';
import { AuthContext } from '../Context/AuthProvider';
import axios from 'axios';
import { FaCalendarAlt, FaUser, FaEdit, FaTrash } from 'react-icons/fa';
import Swal from 'sweetalert2'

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

  // const handleDelete=async(id)=>{
  //     try {
  //       axios.delete(`${import.meta.env.VITE_SERVER}/deleteRegister/${id}`)
        
  //     } catch (error) {
  //       console.log(error,'error hoise')
        
  //     }
  
  //   }


  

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
        await axios.delete(`${import.meta.env.VITE_SERVER}/deleteRegister/${id}`);
  // ✅ Remove from UI
        setApplyList(prev => prev.filter(item => item._id !== id));
        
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
                    <button onClick={()=> handleDelete(item._id)} className="text-red-500 hover:underline flex items-center gap-1">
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
