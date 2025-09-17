import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const { username } = useParams();
  const navigate = useNavigate();
  const loggedInUser = localStorage.getItem("loggedInUser");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("authToken");
        const response = await axios.get(`http://localhost:8000/u/${username}/`, {
          headers: { Authorization: `Token ${token}` },
        });
        setUser(response.data);
      } catch (error) {
        alert("Error fetching profile: " + error.message);
        navigate("/login", { replace: true });
      }
    };
    fetchProfile();
  }, [username]);

  const handleProfile = () => navigate("/profile-setup");
  const handleGame = () => navigate("/games");
  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("loggedInUser");
    alert("Logged out successfully!");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex bg-gray-900 text-white">

      <aside className="w-60 bg-gray-800 flex flex-col py-6 px-4">
        <h1 className="text-2xl font-bold text-teal-400 mb-8">MemoryGame</h1>
        <nav className="space-y-4">
          <button
            onClick={handleGame}
            className="w-full text-left py-2 px-3 rounded-lg hover:bg-gray-700 transition"
          >
            🎮 Games
          </button>
          <button
            onClick={() => navigate(`/u/${loggedInUser}`)}
            className="w-full text-left py-2 px-3 rounded-lg hover:bg-gray-700 transition"
          >
            👤 Profile
          </button>
          <button
            onClick={handleLogout}
            className="w-full text-left py-2 px-3 rounded-lg hover:bg-gray-700 text-red-400 transition"
          >
            🚪 Logout
          </button>
        </nav>
      </aside>

      <main className="flex-1 p-8 relative">

        {loggedInUser === username && (
          <button
            onClick={handleProfile}
            className="absolute top-6 right-6 bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-xl shadow"
          >
            ✏️ Edit Profile
          </button>
        )}

        <div className="bg-gray-800 rounded-2xl shadow-xl p-8 max-w-2xl mx-auto">
          {user ? (
            <div className="flex flex-col items-center">
              <img
                src={
                  user.profilepic
                    ? `http://localhost:8000${user.profilepic}`
                    : "http://127.0.0.1:8000/media/profile_pics/default.jpg"
                }
                alt="Profile"
                className="w-32 h-32 rounded-2xl mb-4 object-cover border-white border-2"
              />
              <h2 className="text-2xl font-bold">{user.username}</h2>
              <p className="text-gray-400 mt-1">
                Memory Points: {user.memory_points}
              </p>
            </div>
          ) : (
            <p className="text-gray-500 text-center">Loading profile...</p>
          )}
        </div>
      </main>
    </div>
  );
}
