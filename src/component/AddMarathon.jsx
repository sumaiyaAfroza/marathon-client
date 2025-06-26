import React, { use, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import axios from "axios";
import { AuthContext } from "../Context/AuthProvider";

const AddMarathon = () => {
    const {user} = use(AuthContext)
    const [formData, setFormData] = useState({
        title: "",
        location: "",
        distance: "",
        description: "",
        image: "",
        startRegDate: null,
        endRegDate: null,
        marathonStartDate: null,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const marathon = {
            ...formData,
            createdAt: new Date(),
            totalRegistration: 0,
            email: user.email, 
        };
        console.log(marathon)

        try {
            const res = await axios.post(`${import.meta.env.VITE_SERVER}/marathons`, marathon)
            // .then(data => console.log(data?.data))
            if (res.data.insertedId) {
                alert("✅ Marathon added successfully!");
                setFormData({
                    title: "",
                    location: "",
                    distance: "",
                    description: "",
                    image: "",
                    startRegDate: null,
                    endRegDate: null,
                    marathonStartDate: null,
                });
            }
        } catch (err) {
            console.error(err);
            alert("❌ Failed to add marathon.");
        }
    };

    return (
        <div className="max-w-3xl mx-auto bg-white shadow p-6 rounded-lg">
            <h2 className="text-2xl font-bold mb-6">Add New Marathon</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="text"
                    name="title"
                    placeholder="Marathon Title"
                    value={formData.title}
                    onChange={handleChange}
                    className="w-full border px-4 py-2 rounded"
                    required
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                        <label className="block mb-1">Start Registration Date</label>
                        <DatePicker
                            selected={formData.startRegDate}
                            onChange={(date) => setFormData((prev) => ({ ...prev, startRegDate: date }))}
                            className="w-full border px-2 py-1 rounded"
                            placeholderText="Select date"
                            required
                        />
                    </div>
                    <div>
                        <label className="block mb-1">End Registration Date</label>
                        <DatePicker
                            selected={formData.endRegDate}
                            onChange={(date) => setFormData((prev) => ({ ...prev, endRegDate: date }))}
                            className="w-full border px-2 py-1 rounded"
                            placeholderText="Select date"
                            required
                        />
                    </div>
                    <div>
                        <label className="block mb-1">Marathon Start Date</label>
                        <DatePicker
                            selected={formData.marathonStartDate}
                            onChange={(date) => setFormData((prev) => ({ ...prev, marathonStartDate: date }))}
                            className="w-full border px-2 py-1 rounded"
                            placeholderText="Select date"
                            required
                        />
                    </div>
                </div>
                <input
                    type="text"
                    name="location"
                    placeholder="Location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full border px-4 py-2 rounded"
                    required
                />
                <select
                    name="distance"
                    value={formData.distance}
                    onChange={handleChange}
                    className="w-full border px-4 py-2 rounded"
                    required
                >
                    <option value="">Select Running Distance</option>
                    <option value="3k">3k</option>
                    <option value="10k">10k</option>
                    <option value="25k">25k</option>
                </select>
                <textarea
                    name="description"
                    placeholder="Description"
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full border px-4 py-2 rounded"
                    required
                />
                <input
                    type="text"
                    name="image"
                    placeholder="Image URL"
                    value={formData.image}
                    onChange={handleChange}
                    className="w-full border px-4 py-2 rounded"
                    required
                />
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
                >
                    Submit
                </button>
            </form>
        </div>
    );
};

export default AddMarathon;



// import React from 'react'

// const AddMarathon = () => {
//   return (
//     <div>
//         <h1>addmarathon</h1>
      
//     </div>
//   )
// }

// export default AddMarathon
