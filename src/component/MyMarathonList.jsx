import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../Context/AuthProvider';
import axios from 'axios';
import { FaEdit, FaTrash } from 'react-icons/fa';
import UpdateMarathon from './UpdateMarathon';
import DeleteConfirmModal from './DeleteConfirmModal';


const MyMarathonList = () => {
  const { user } = useContext(AuthContext);
  const [list, setList] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [deletingItemId, setDeletingItemId] = useState(null); // 🆕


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


  const handleDelete = async () => {
    try {
      await axios.delete(`${import.meta.env.VITE_SERVER}/deleteMarathon/${deletingItemId}`);
      setList(prev => prev.filter(item => item._id !== deletingItemId));
      setDeletingItemId(null); // Close modal
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

  const handleUpdate = (id, updatedItem) => {
    setList(prev => prev.map(item => item._id === id ? { ...item, ...updatedItem } : item));
  };

  
  return (
    <div className="p-6 bg-blue-100 dark:bg-gray-700">
      <h1 className="text-2xl font-bold mb-6">Your Created Marathons</h1>

      <div className="overflow-x-auto rounded-lg p-2 shadow-lg">
        <table className="min-w-full text-left bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
          <thead className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 uppercase text-sm">
            <tr>
              <th className="px-4 py-3 border">#</th>
              <th className="px-4 py-3 border">Marathon Title</th>
              <th className="px-4 py-3 border">Date</th>
              <th className="px-4 py-3 border">Distance</th>
              <th className="px-4 py-3 border">Location</th>
              <th className="px-4 py-3 border">Actions</th>
            </tr>
          </thead>

          <tbody className="text-gray-800 dark:text-white">
            {list.length > 0 ? (
              list.map((data, idx) => (
                <tr key={idx} className="border-t hover:bg-gray-50 dark:hover:bg-gray-800  transition">
                  <td className="text-center border px-3">{idx + 1}</td>
                  <td className="border py-2 px-2">{data.title}</td>
                  <td className="border py-2 px-2">{data.marathonStartDate}</td>
                  <td className="border py-2 px-2">{data.distance}</td>
                  <td className="border py-2 px-2">{data.location}</td>
                  <td className="border py-2 px-2 text-center">
                    <div className="flex  items-center gap-2">
                      <button
                        onClick={() => setEditingItem(data)}
                        className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm"
                      >
                        <FaEdit /> update
                      </button>
                      <button
                        onClick={() => setDeletingItemId(data._id)} // 🆕
                        className="flex items-center gap-1 bg-blue-400 hover:bg--700 text-black px-3 py-1 rounded text-sm"
                      >
                        <FaTrash /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center px-6 py-6 text-gray-400">No marathons found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 🆕 Update Modal */}
      {editingItem && (
        <UpdateMarathon
          item={editingItem}
          onClose={() => setEditingItem(null)}
          onUpdate={handleUpdate}
        />
      )}

      {/* 🆕 Delete Modal */}
      {deletingItemId && (
        <DeleteConfirmModal
          onConfirm={handleDelete}
          onCancel={() => setDeletingItemId(null)}
        />
      )}
    </div>
  );
};

export default MyMarathonList;







// // src/pages/MyMarathonList.jsx
// import React, { useEffect, useState, useContext } from 'react';
// import { AuthContext } from '../Context/AuthProvider';
// import axios from 'axios';
// import { FaEdit, FaTrash } from 'react-icons/fa';
// import Swal from 'sweetalert2';
// import UpdateMarathon from './UpdateMarathon';


// const MyMarathonList = () => {
//   const { user } = useContext(AuthContext);
//   const [list, setList] = useState([]);
//   const [editingItem, setEditingItem] = useState(null);

//   useEffect(() => {
//     const fetchList = async () => {
//       try {
//         const res = await axios.get(`${import.meta.env.VITE_SERVER}/marathons`);
//         const filtered = res.data?.filter(item => item.email === user?.email);
//         setList(filtered || []);
//       } catch (error) {
//         console.error('Error fetching marathon list:', error);
//       }
//     };

//     if (user?.email) {
//       fetchList();
//     }
//   }, [user?.email]);

//   const handleDelete = async (id) => {
//     Swal.fire({
//       title: 'Are you sure?',
//       text: "You won't be able to undo this!",
//       icon: 'warning',
//       showCancelButton: true,
//       confirmButtonColor: '#d33',
//       cancelButtonColor: '#3085d6',
//       confirmButtonText: 'Yes, delete it!'
//     }).then(async (result) => {
//       if (result.isConfirmed) {
//         try {
//           await axios.delete(`${import.meta.env.VITE_SERVER}/deleteMarathon/${id}`);
//           setList(prev => prev.filter(item => item._id !== id));
//           Swal.fire('Deleted!', 'Your registration has been deleted.', 'success');
//         } catch (error) {
//           console.error('Delete error:', error);
//           Swal.fire('Failed!', 'Something went wrong. Try again later.', 'error');
//         }
//       }
//     });
//   };

//   const handleUpdate = (id, updatedItem) => {
//     setList(prev => prev.map(item => item._id === id ? { ...item, ...updatedItem } : item));
//   };

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-6">Your Created Marathons</h1>

//       <div className="overflow-x-auto rounded-lg shadow-lg">
//         <table className="min-w-full text-left bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
//           <thead className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 uppercase text-sm">
//             <tr>
//               <th className="px-4 py-3 border">#</th>
//               <th className="px-4 py-3 border">Marathon Title</th>
//               <th className="px-4 py-3 border">Date</th>
//               <th className="px-4 py-3 border">Distance</th>
//               <th className="px-4 py-3 border">Location</th>
//               <th className="px-4 py-3 border">Actions</th>
//             </tr>
//           </thead>

//           <tbody className="text-gray-800 dark:text-gray-100">
//             {list.length > 0 ? (
//               list.map((data, idx) => (
//                 <tr key={idx} className="border-t hover:bg-gray-50 dark:hover:bg-gray-800 transition">
//                   <td className="text-center border px-3">{idx + 1}</td>
//                   <td className="border px-3">{data.title}</td>
//                   <td className="border px-3">{data.marathonStartDate}</td>
//                   <td className="border px-3">{data.distance}</td>
//                   <td className="border px-3">{data.location}</td>
//                   <td className="border px-3 text-center">
//                     <div className="flex flex-col items-center gap-2">
//                       <button
//                         onClick={() => setEditingItem(data)}
//                         className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm"
//                       >
//                         <FaEdit /> Update
//                       </button>
//                       <button
//                         onClick={() => handleDelete(data._id)}
//                         className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
//                       >
//                         <FaTrash /> Delete
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="6" className="text-center px-6 py-6 text-gray-400">No marathons found.</td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* ✅ Update Modal */}
//       {editingItem && (
//         <UpdateMarathon
//           item={editingItem}
//           onClose={() => setEditingItem(null)}
//           onUpdate={handleUpdate}
//         />
//       )}
//     </div>
//   );
// };

// export default MyMarathonList;