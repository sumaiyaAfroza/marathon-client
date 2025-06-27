import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../Context/AuthProvider';
import Swal from 'sweetalert2';

const UpdateApply = ({ applyData, onUpdate, onClose }) => {
  const { user } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    marathonTitle: '',
    marathonStartDate: '',
    firstName: '',
    lastName: '',
    number: '',
    email: user?.email,
  });

  useEffect(() => {
    if (applyData) {
      setFormData({
        marathonTitle: applyData.marathonTitle || '',
        marathonStartDate: applyData.marathonStartDate || '',
        firstName: applyData.firstName || '',
        lastName: applyData.lastName || '',
        number: applyData.number || '',
        email: user?.email,
      });
    }
  }, [applyData, user?.email]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${import.meta.env.VITE_SERVER}/updateApplyList/${applyData._id}`, formData);
      Swal.fire('Updated!', 'Application updated successfully.', 'success');
      onUpdate(); // Refresh the list
      onClose(); // Close the modal automatically
    } catch (error) {
      console.error('Update error:', error);
      Swal.fire('Error', 'Update failed. Please try again.', 'error');
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium">Marathon Title</label>
          <input
            type="text"
            value={formData.marathonTitle}
            onChange={(e) => setFormData({ ...formData, marathonTitle: e.target.value })}
            className="w-full p-2 border rounded"
          />
        </div>
        <div>
          <label className="block font-medium">Start Date</label>
          <input
            type="date"
            value={formData.marathonStartDate}
            onChange={(e) => setFormData({ ...formData, marathonStartDate: e.target.value })}
            className="w-full p-2 border rounded"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-medium">First Name</label>
            <input
              type="text"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              className="w-full p-2 border rounded"
            />
          </div>
          <div>
            <label className="block font-medium">Last Name</label>
            <input
              type="text"
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              className="w-full p-2 border rounded"
            />
          </div>
        </div>
        <div>
          <label className="block font-medium">Contact Number</label>
          <input
            type="text"
            value={formData.number}
            onChange={(e) => setFormData({ ...formData, number: e.target.value })}
            className="w-full p-2 border rounded"
          />
        </div>
        <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          Update Application
        </button>
      </form>
    </div>
  );
};

export default UpdateApply;



// import React, { useEffect, useState, useContext } from 'react';

// import axios from 'axios';
// import { AuthContext } from '../Context/AuthProvider';
// import Swal from 'sweetalert2';
// import { useNavigate, useParams } from 'react-router';

// const UpdateApply = () => {
//   const { user } = useContext(AuthContext);
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [applyData, setApplyData] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchApplyData = async () => {
//       try {
//         const res = await axios.get(`${import.meta.env.VITE_SERVER}/marathonRegister/${id}`);
//         console.log(res?.data)
//         setApplyData(res?.data);
//         setLoading(false);
//       } catch (error) {
//         console.error('Error fetching apply data:', error);
//         setLoading(false);
//       }
//     };

//     if (id) {
//       fetchApplyData();
//     }
//   }, [id]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const form = e.target;
//     const updatedInfo = {
//       marathonTitle: form.marathonTitle.value,
//       marathonStartDate: form.marathonStartDate.value,
//       firstName: form.firstName.value,
//       lastName: form.lastName.value,
//       number: form.number.value,
//       email: user?.email,
//     };

//     try {
//       await axios.put(`${import.meta.env.VITE_SERVER}/updateApplyList/${id}`, updatedInfo);
//       Swal.fire('Updated!', 'Application updated successfully.', 'success');
//       navigate('/dashboard/my-applies');
//     } catch (error) {
//       console.error('Update error:', error);
//       Swal.fire('Error', 'Update failed. Please try again.', 'error');
//     }
//   };

//   if (loading) {
//     return <p className="text-center py-10">Loading...</p>;
//   }

//   if (!applyData) {
//     return <p className="text-center py-10 text-red-500">No data found</p>;
//   }

//   return (
//     <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow">
//       <h2 className="text-2xl font-bold mb-4">Update Your Application</h2>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label className="block font-medium">Marathon Title</label>
//           <input type="text" name="marathonTitle" defaultValue={applyData.marathonTitle} className="w-full p-2 border rounded" />
//         </div>
//         <div>
//           <label className="block font-medium">Start Date</label>
//           <input type="date" name="marathonStartDate" defaultValue={applyData.marathonStartDate} className="w-full p-2 border rounded" />
//         </div>
//         <div className="grid grid-cols-2 gap-4">
//           <div>
//             <label className="block font-medium">First Name</label>
//             <input type="text" name="firstName" defaultValue={applyData.firstName} className="w-full p-2 border rounded" />
//           </div>
//           <div>
//             <label className="block font-medium">Last Name</label>
//             <input type="text" name="lastName" defaultValue={applyData.lastName} className="w-full p-2 border rounded" />
//           </div>
//         </div>
//         <div>
//           <label className="block font-medium">Contact Number</label>
//           <input type="text" name="number" defaultValue={applyData.number} className="w-full p-2 border rounded" />
//         </div>
//         <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
//           Update Application
//         </button>
//       </form>
//     </div>
//   );
// };

// export default UpdateApply;



// import React, { use } from 'react'
// import { useLoaderData } from 'react-router'
// import { AuthContext } from '../Context/AuthProvider'

// const UpdateApply = () => {
//     const {user} = use(AuthContext)
    

//     use
//     // console.log(applyLoader)
//   return (
//     <div>
      
//     </div>
//   )
// }

// export default UpdateApply
