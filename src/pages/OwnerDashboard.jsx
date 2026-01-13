import { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";
import Navbar from "../components/Navbar";
import RoomCard from "../components/RoomCard";

export default function OwnerDashboard() {
  // States for rooms and form inputs
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);

  const [editingRoomId, setEditingRoomId] = useState(null); // null = adding new room

  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [tenantPreferences, setTenantPreferences] = useState("");
  const [contact, setContact] = useState("");
  const [images, setImages] = useState([]);

  // Fetch rooms for logged-in owner
  const fetchRooms = async () => {
    try {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData?.user) return;

      const { data, error } = await supabase
        .from("room")
        .select("*, room_images(image_url)")
        .eq("owner_id", userData.user.id);

      if (error) throw error;
      setRooms(data);
    } catch (err) {
      console.error("Error fetching rooms:", err.message);
      setRooms([]);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  // Handle image file selection
  const handleImages = (e) => {
    setImages([...e.target.files]);
  };

  // Upload images to Supabase storage and insert into room_images table
 /* const uploadImages = async (roomId) => {
    for (let file of images) {
      const { data, error } = await supabase.storage
        .from("room_images")
        .upload(`rooms/${file.name}`, file, { upsert: true });

      if (error) {
        console.error(error.message);
        continue;
      }

      const { publicUrl } = supabase.storage
        .from("room_images")
        .getPublicUrl(data.path);

      await supabase.from("room_images").insert([
        { room_id: roomId, image_url: publicUrl },
      ]);
    }
  };*/

  //kjiu
  const uploadImages = async (roomId) => {
  if (!images || images.length === 0) return; // no images to upload

  for (let file of images) {
    if (!file) continue;

    try {
      // Create unique filename to avoid overwriting
      const filePath = `rooms/${roomId}-${Date.now()}-${file.name}`;

      // 1️⃣ Upload file to Supabase storage
      const uploadResult = await supabase.storage
        .from("room_images")
        .upload(filePath, file);

      if (uploadResult.error) {
        console.error("Storage upload error:", uploadResult.error.message);
        continue;
      }

      // 2️⃣ Get public URL
      const publicUrlResult = supabase.storage
        .from("room_images")
        .getPublicUrl(filePath);

      if (publicUrlResult.error) {
        console.error("Get public URL error:", publicUrlResult.error.message);
        continue;
      }

      const publicUrl = publicUrlResult.data.publicUrl;

      // 3️⃣ Insert image URL into the room_images table
      const { error: dbError } = await supabase.from("room_images").insert([
        {
          room_id: roomId,
          image_url: publicUrl,
        },
      ]);

      if (dbError) {
        console.error("DB insert error:", dbError.message);
      }

    } catch (err) {
      console.error("Unexpected error uploading image:", err.message);
    }
  }
};

  //kj


  // Add or Edit Room
  const saveRoom = async () => {
    if (!title || !location || !price || !propertyType || !tenantPreferences || !contact) {
      return alert("Please fill all fields");
    }

    setLoading(true);
    try {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData?.user) throw new Error("User not logged in");

      const ownerId = userData.user.id;

      let roomData;
      if (editingRoomId) {
        // Update existing room
        const { data, error } = await supabase
          .from("room")
          .update({
            title,
            location,
            price,
            property_type: propertyType,
            tenant_preferences: tenantPreferences,
            contact,
          })
          .eq("id", editingRoomId)
          .select()
          .single();

        if (error) throw error;
        roomData = data;

      } else {
        // Add new room
        const { data, error } = await supabase
          .from("room")
          .insert([{
            title,
            location,
            price,
            property_type: propertyType,
            tenant_preferences: tenantPreferences,
            contact,
            owner_id: ownerId
          }])
          .select()
          .single();

        if (error) throw error;
        roomData = data;
      }

      // Upload images if any
      if (images.length > 0) {
        await uploadImages(roomData.id);
      }

      // Reset form
      setTitle("");
      setLocation("");
      setPrice("");
      setPropertyType("");
      setTenantPreferences("");
      setContact("");
      setImages([]);
      setEditingRoomId(null);

      fetchRooms();
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Delete room
  const deleteRoom = async (roomId) => {
    if (!window.confirm("Are you sure you want to delete this room?")) return;

    const { error } = await supabase.from("room").delete().eq("id", roomId);
    if (error) alert(error.message);
    else fetchRooms();
  };

  // Edit room — prefill form
  const editRoom = (room) => {
    setEditingRoomId(room.id);
    setTitle(room.title);
    setLocation(room.location);
    setPrice(room.price);
    setPropertyType(room.property_type);
    setTenantPreferences(room.tenant_preferences);
    setContact(room.contact);
    setImages([]); // clear selected images; can upload more
  };

  return (
    <div>
      <Navbar />
      <div className="px-10 py-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2"> Welcome Owners..</h2>
        <p className="text-gray-500 mb-6">
          Add, edit, or delete your rooms.
        </p>

        {/* Add/Edit Room Form */}
        <div className="bg-white p-6 rounded-xl shadow mb-10">
          <h3 className="text-xl font-semibold mb-4">{editingRoomId ? "Edit Room" : "Add New Room"}</h3>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Title"
              className="w-full p-3 border rounded"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <input
              type="text"
              placeholder="Location"
              className="w-full p-3 border rounded"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
            <input
              type="number"
              placeholder="Price"
              className="w-full p-3 border rounded"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
            <input
              type="text"
              placeholder="Property Type"
              className="w-full p-3 border rounded"
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
            />
            <input
              type="text"
              placeholder="Tenant Preferences"
              className="w-full p-3 border rounded"
              value={tenantPreferences}
              onChange={(e) => setTenantPreferences(e.target.value)}
            />
            <input
              type="text"
              placeholder="Contact Number"
              className="w-full p-3 border rounded"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
            />
            <input
              type="file"
              multiple
              className="w-full"
              onChange={handleImages}
            />
            <button
              onClick={saveRoom}
              disabled={loading}
              className="bg-black text-white py-2 px-4 rounded"
            >
              {loading ? "Saving..." : editingRoomId ? "Update Room" : "Add Room"}
            </button>
          </div>
        </div>

        {/* List of Rooms */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Your Rooms</h3>
          {rooms.length === 0 && <p>No rooms added yet.</p>}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rooms.map((room) => (
              <div key={room.id} className="bg-white p-4 rounded-xl shadow relative">
                <RoomCard
                  room={{
                    image: room.room_images?.[0]?.image_url || "",
                    title: room.title,
                    location: room.location,
                    price: room.price,
                    propertyType: room.property_type,
                    tenantPreference: room.tenant_preferences,
                    contact: room.contact,
                  }}
                />
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => editRoom(room)}
                    className="bg-blue-500 text-white px-2 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteRoom(room.id)}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
