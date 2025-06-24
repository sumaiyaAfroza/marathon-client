import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router";
import axios from "axios";
import { format } from 'date-fns';
import Lottie from "lottie-react";
import regMarathon from '../assets/regmarathon.json';
import { AuthContext } from "../Context/AuthProvider";

const RegisterMarathon = () => {
  const { user } = useContext(AuthContext);
  const { id } = useParams();
  const [item, setItem] = useState({});
  const { title, startRegDate } = item;

  // fetch marathon info
  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_SERVER}/marathonRegister/${id}`)
      .then((res) => setItem(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  // handle form submit
  const handleRegister = async (e) => {
    e.preventDefault();
    const form = e.target;

    const registration = {
      email: user?.email,
      marathonId: id,
      marathonTitle: item.title,
      startRegDate: item.startRegDate,
      firstName: form.firstName.value,
      lastName: form.lastName.value,
      number: form.number.value,
      info: form.information.value,
      registeredAt: new Date()
    };

    try {
      const res = await axios.post(`${import.meta.env.VITE_SERVER}/registerMarathon`, registration);
      if (res.data.success) {
        alert("✅ Registered Successfully & Count Updated!");
        form.reset();
      }
    } catch (error) {
      console.error(error);
      alert("❌ Registration Failed");
    }
  };

  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-12 max-w-6xl mx-auto p-4">
      {/* Lottie animation */}
      <div className="w-full md:w-1/2">
        <Lottie className="h-[500px]" animationData={regMarathon} loop={true} />
      </div>

      {/* Form */}
      <form onSubmit={handleRegister} className="w-full md:w-1/2 border p-6 rounded-lg bg-white shadow-md space-y-4">
        <h2 className="text-xl font-bold mb-4">Marathon Registration</h2>

        {/* Email */}
        <div>
          <label className="block mb-1 font-medium">Email:</label>
          <input
            type="text"
            className="w-full p-2 border rounded bg-gray-100"
            readOnly
            defaultValue={user?.email}
          />
        </div>

        {/* Marathon Title */}
        <div>
          <label className="block mb-1 font-medium">Marathon Title:</label>
          <input
            type="text"
            className="w-full p-2 border rounded bg-gray-100"
            readOnly
            defaultValue={title}
          />
        </div>

        {/* Start Date */}
        <div>
          <label className="block mb-1 font-medium">Start Date:</label>
          <input
            type="text"
            className="w-full p-2 border rounded bg-gray-100"
            readOnly
            value={startRegDate ? format(new Date(startRegDate), 'dd MMM yyyy, hh:mm a') : ''}
          />
        </div>

        {/* First & Last Name */}
        <div className="flex gap-4">
          <div className="w-1/2">
            <label className="block mb-1 font-medium">First Name *</label>
            <input
              type="text"
              name="firstName"
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div className="w-1/2">
            <label className="block mb-1 font-medium">Last Name *</label>
            <input
              type="text"
              name="lastName"
              className="w-full p-2 border rounded"
              required
            />
          </div>
        </div>

        {/* Contact Number */}
        <div>
          <label className="block mb-1 font-medium">Contact Number *</label>
          <input
            type="text"
            name="number"
            className="w-full p-2 border rounded"
            required
          />
        </div>

        {/* Additional Info */}
        <div>
          <label className="block mb-1 font-medium">Additional Info:</label>
          <textarea
            name="information"
            className="w-full p-2 border rounded"
            placeholder="Any extra message"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-all"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default RegisterMarathon;




// import React, { use, useEffect, useState } from "react";
// import { AuthContext } from "../Context/AuthProvider";
// import { useParams } from "react-router";
// import axios from "axios";
// import { format } from 'date-fns';
// import Lottie from "lottie-react";
// import regMarathon from '../assets/regmarathon.json'

// const RegisterMarathon = () => {
//   const { user } = use(AuthContext);
//   const { id } = useParams();
//   console.log(id);
//   const [item, setItem] = useState({});
//   const { title, startRegDate } = item;

//   useEffect(() => {
//     axios
//       .get(`${import.meta.env.VITE_SERVER}/marathonRegister/${id}`)
//       .then((res) => {
//         console.log(res.data);
//         setItem(res.data);
//       });
//   }, [id]);

//   return (
//     <div className="flex flex-row items-center justify-center gap-20">
        
//         {/* lottie */}
//         <div>
//             <Lottie className="mb-10 h-[700px]" animationData={regMarathon} loop={true}></Lottie>
//         </div>
//         {/* from */}
//       <form className="border p-6 ">
//         <div>
//              <label  className="block mb-1 font-medium"> Email : </label>
//             <input
//           className="input"
//           type="text"
//           readOnly
//           defaultValue={user.email}
//         />
//         </div>
//         <div>
//             <label  className="block mb-1 font-medium"> Marathon Title :</label>
//             <input className="input" type="text" readOnly defaultValue={title} />
//         </div>
//         <div>
//     <label className="block mb-1 font-medium">Start Date:</label>
//     <input
//         className="input w-full border px-3 py-2 rounded"
//         type="text"
//         readOnly
//         value={startRegDate ? format(new Date(startRegDate), 'dd MMM yyyy, hh:mm a') : ''}
//     />
// </div>
        
//         <div className="flex gap-4">
//             <div>
//           <label className="block mb-1 font-medium">First Name *</label>
//           <input
//             type="text"
//             name="firstName"
//             className="w-full p-2 border border-gray-300 rounded"
//             required
//           />
//         </div>
//         <div>
//           <label className="block mb-1 font-medium">Last Name *</label>
//           <input
//             type="text"
//             name="LastName"
//             className="w-full p-2 border border-gray-300 rounded"
//             required
//           />
//         </div>
//         </div>
//         <div>
//           <label className="block mb-1 font-medium">Contact Number *</label>
//           <input
//             type="text"
//             name="number"
//             className="w-full p-2 border border-gray-300 rounded"
//             required
//           />
//         </div>
//         <div>
//           <label className="block mb-1 font-medium"> Additional Information :</label>
//           <input
//             type="text"
//             name="information"
//             className="w-full p-2 border border-gray-300 rounded"
//             required
//           />
//         </div> 
//        <button className="btn btn-primary my-5"> Register </button> 
//       </form>
//     </div>
//   );
// };

// export default RegisterMarathon;
