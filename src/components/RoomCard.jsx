import React from "react";
import { Phone, MapPin, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function RoomCard({ room }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.03 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 transition"
    >
      {room.image && (
  <img
    src={room.image}
    alt="Room"
    className="w-full h-44 object-cover"
  />
)}


      <div className="p-4 space-y-1">
        <h2 className="text-xl font-semibold">{room.title}</h2>

        <p className="flex items-center gap-1 text-sm text-gray-600">
          <MapPin size={16}/> {room.location}
        </p>

        <p className="text-lg font-bold text-black">₹{room.price}/month</p>

        <p className="flex items-center gap-1 text-sm">
          <Users size={16}/> {room.propertyType} • {room.tenantPreference}
        </p>

        <p className="flex items-center gap-1 text-sm text-gray-700">
          <Users size={16}/> {room.tenantPreference}
        </p>

        <p className="flex items-center gap-1 text-sm font-medium text-gray-800 pt-2">
          <Phone size={16}/> {room.contact}
        </p>
      </div>
    </motion.div>
  );
}
