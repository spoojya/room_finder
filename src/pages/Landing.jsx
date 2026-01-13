import { useNavigate } from "react-router-dom";
import logo from "../images/logo.webp"; // 👈 small image (replace with yours)

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage: `url('https://png.pngtree.com/thumb_back/fw800/background/20230705/pngtree-d-rendering-of-contemporary-living-room-with-a-yellow-color-scheme-image_3713545.jpg')`,
      }}
    >
      {/* 🔹 Top-left image */}
      <div className="absolute top-6 left-8 z-10">
        <img
          src={logo}
          alt="RoomFinder Logo"
          className="w-40 h-40 object-contain"
        />
      </div>

      {/* 🔹 Main content (moves according to image placement) */}
      <div className="relative z-10 pt-40 flex flex-col items-center  text-center text-white px-66">
        <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">
          Welcome to ROOMZ.
        </h1>
        <h6 className="text-lg mb-8 drop-shadow-md">
        Simple  Smart  Reliable
        </h6>
        <p className="text-2xl mb-8 drop-shadow-md">
          “Find Your Perfect Room or List Yours Effortlessly!”
        </p>

        <div className="flex gap-4">
          <button
            onClick={() => navigate("/login")}
            className="bg-blue-600 text-white px-6 py-2 rounded font-semibold hover:bg-blue-400 transition"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/signup")}
            className="bg-blue-600 text-white px-6 py-2 rounded font-semibold hover:bg-blue-400 transition"
          >
            Signup
          </button>
        </div>
      </div>
    </div>
  );
}
