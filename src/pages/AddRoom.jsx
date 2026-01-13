import { useState } from "react";
import Navbar from "../components/Navbar";
import { Upload } from "lucide-react";
import { motion } from "framer-motion";

export default function AddRoom() {
  const [form, setForm] = useState({ title:"", location:"", price:"", propertyType:"", tenantPreference:"", contact:"", images:[] });

  const update = (e) => setForm({...form, [e.target.name]: e.target.value});
  const uploadImages = (e) => setForm({...form, images:[...e.target.files]});

  const submit = (e) => {
    e.preventDefault();
    alert("Room listed (dummy mode)! Supabase will be connected later.");
  };

  return (
    <div>
      <Navbar/>
      <motion.form onSubmit={submit}
        initial={{opacity:0}} animate={{opacity:1}}
        className="max-w-3xl mx-auto bg-white mt-10 p-8 rounded-2xl shadow-lg border space-y-5"
      >
        <h2 className="text-3xl font-bold text-gray-800">List Your Property</h2>

        <input name="title" placeholder="Room Title" onChange={update}
          className="w-full p-4 border rounded-lg text-sm outline-none"/>

        <input name="location" placeholder="Location (priority)" onChange={update}
          className="w-full p-4 border rounded-lg text-sm outline-none"/>

        <input name="price" placeholder="Rent Price" onChange={update}
          className="w-full p-4 border rounded-lg text-sm outline-none"/>

        <select name="propertyType" onChange={update}
          className="w-full p-4 border rounded-lg text-sm outline-none">
          <option value="">Select Property Type</option>
          <option>1 BHK</option><option>2 BHK</option>
          <option>1 Bed</option><option>2 Bed</option><option>3 Bed</option>
        </select>

        <select name="tenantPreference" onChange={update}
          className="w-full p-4 border rounded-lg text-sm outline-none">
          <option value="">Select Tenant Preference</option>
          <option>Bachelor</option><option>Family</option>
          <option>Girls</option><option>Working</option>
        </select>

        <input name="contact" placeholder="Contact Number" onChange={update}
          className="w-full p-4 border rounded-lg text-sm outline-none"/>

        {/* Image Upload */}
        <div className="border-2 border-dashed p-6 rounded-xl text-center">
          <Upload className="mx-auto mb-2"/>
          <p className="text-sm text-gray-500 mb-2">Upload Multiple Room Images</p>
          <input type="file" multiple onChange={uploadImages} className="text-sm"/>
        </div>

        <button className="w-full bg-black text-white py-4 rounded-xl font-semibold hover:bg-gray-800 transition">
          Publish Listing
        </button>
      </motion.form>
    </div>
  );
}
