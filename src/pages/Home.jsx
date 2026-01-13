import { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";
import Navbar from "../components/Navbar";
import RoomCard from "../components/RoomCard";
import Filters from "../components/Filters";
import img2 from "../images/img2.webp";
import img4 from "../images/img4.jpg";
import img5 from "../images/img5.avif";
import img6 from "../images/img6.webp";
import img7 from "../images/img7.jpg";
import img8 from "../images/img8.jpg";
import img9 from "../images/img9.jpg";
import img10 from "../images/img10.jpg";
import img11 from "../images/img11.avif";
import img12 from "../images/img12.webp";
import img13 from "../images/img13.jpg";
import img14 from "../images/img14.jpg";

export default function Home() {
  const [filters, setFilters] = useState({
    location: "",
    minPrice: "",
    maxPrice: "",
    propertyType: "",
    tenantPreference: ""
  });

  // ✅ DB rooms
  const [dbRooms, setDbRooms] = useState([]);

  // ✅ Dummy rooms (unchanged)
  const dummyRooms = [
    {
      id: "d1",
      image: img2,
      title: "Premium 1BHK Studio",
      location: "Bangalore - BSK 3rd Stage",
      price: 11000,
      propertyType: "1 BHK",
      tenantPreference: "Working",
      contact: "9900112233"
    },
    {
      id: "d2",
      image: img4,
      title: "Modern 2 Sharing Room",
      location: "Bangalore - Jayanagar",
      price: 8500,
      propertyType: "2 Bed",
      tenantPreference: "Girls",
      contact: "9988001122"
    },
    {
      id: "d3",
      image: img5,
      title: "2BHK Family Apartment",
      location: "Bangalore - Koramangala",
      price: 17000,
      propertyType: "2 BHK",
      tenantPreference: "Family",
      contact: "8877553311"
    },
    {
    id: "d4",
    image: img6,
    title: "Cozy Studio Flat",
    location: "Bangalore - HSR Layout",
    price: 9000,
    propertyType: "Studio",
    tenantPreference: "Working",
    contact: "9900223344"
  },
  {
    id: "d5",
    image: img7,
    title: "Spacious 1BHK",
    location: "Bangalore - Whitefield",
    price: 12000,
    propertyType: "1 BHK",
    tenantPreference: "Single",
    contact: "9876543210"
  },
  {
    id: "d6",
    image: img8,
    title: "Luxury 2BHK Apartment",
    location: "Bangalore - Indiranagar",
    price: 20000,
    propertyType: "2 BHK",
    tenantPreference: "Family",
    contact: "9123456789"
  },
  {
    id: "d7",
    image: img9,
    title: "Compact 1BHK Flat",
    location: "Bangalore - MG Road",
    price: 9500,
    propertyType: "1 BHK",
    tenantPreference: "Working",
    contact: "9988776655"
  },
  {
    id: "d8",
    image: img10,
    title: "Shared 2BHK Room",
    location: "Bangalore - Jayanagar",
    price: 7500,
    propertyType: "2 Bed",
    tenantPreference: "Boys",
    contact: "9900991122"
  },
  {
    id: "d9",
    image: img11,
    title: "Modern Studio Flat",
    location: "Bangalore - HSR Layout",
    price: 10500,
    propertyType: "Studio",
    tenantPreference: "Working",
    contact: "9811223344"
  },
  {
    id: "d10",
    image: img12,
    title: "Elegant 1BHK Apartment",
    location: "Bangalore - Koramangala",
    price: 11500,
    propertyType: "1 BHK",
    tenantPreference: "Single",
    contact: "9900115566"
  },
  {
    id: "d11",
    image: img13,
    title: "2BHK with Balcony",
    location: "Bangalore - Whitefield",
    price: 17500,
    propertyType: "2 BHK",
    tenantPreference: "Family",
    contact: "9877001122"
  },
  {
    id: "d12",
    image: img14,
    title: "Premium Studio Room",
    location: "Bangalore - Indiranagar",
    price: 9500,
    propertyType: "Studio",
    tenantPreference: "Working",
    contact: "9900881122"
  }
  ];

  // ✅ Fetch rooms from Supabase
  useEffect(() => {
    const fetchRooms = async () => {
      const { data, error } = await supabase
        .from("room")
        .select("*, room_images(image_url)");

        console.log("HOME PAGE SUPABASE DATA 👉", data);
        console.log("HOME PAGE SUPABASE ERROR 👉", error);

      if (!error) {
        setDbRooms(data);
      } else {
        console.error(error);
      }
    };

    fetchRooms();
  }, []);
  

  // ✅ Merge dummy + DB rooms
  const allRooms = [
    ...dummyRooms,
    ...dbRooms.map(r => ({
      id: r.id,
      image: r.room_images?.[0]?.image_url || "",
      title: r.title,
      location: r.location,
      price: r.price,
      propertyType: r.property_type,
      tenantPreference: r.tenant_preferences,
      contact: r.contact
    }))
  ];

  // ✅ Apply filters on merged rooms
  const filteredRooms = allRooms.filter(r =>
    (!filters.location || r.location.toLowerCase().includes(filters.location.toLowerCase())) &&
    (!filters.minPrice || r.price >= Number(filters.minPrice)) &&
    (!filters.maxPrice || r.price <= Number(filters.maxPrice)) &&
    (!filters.propertyType || r.propertyType === filters.propertyType) &&
    (!filters.tenantPreference || r.tenantPreference === filters.tenantPreference)
  );

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="px-6 md:px-14 py-8 flex flex-col md:flex-row-reverse gap-8">
        <Filters filters={filters} setFilters={setFilters} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 flex-1">
          {filteredRooms.map(room => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </div>
    </div>
  );
}
