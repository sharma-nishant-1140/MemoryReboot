import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const [userid, setUserid] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state?.successMessage) {
      setMessage(location.state.successMessage);
      setMessageType("success");
    }
  }, [location.state]);

  const handlelogin = async () => {
    try {
      const usernameResponse = await axios.post(
        "http://localhost:8000/get-username/",
        { userid }
      );
      const username = usernameResponse.data.username;

      const response = await axios.post(
        "http://localhost:8000/auth/token/login/",
        { userid, password }
      );
      const token = response.data.auth_token;

      localStorage.setItem("authToken", token);
      localStorage.setItem("loggedInUser", username);
      setMessage("Logged in Successfully!");
      setMessageType("success");

      setTimeout(() => navigate(`/u/${username}`), 500);

    } catch (error) {
      let errorMsg = "";
      if (error.response) {
        errorMsg = JSON.stringify(error.response.data, null, 2);
      } else {
        errorMsg = error.message;
      }

      setMessage("Login failed: " + errorMsg);
      setMessageType("error");

      setTimeout(() => setMessage(""), 2000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Login
        </h2>

        {message && (
          <div
            className={`mb-4 text-center px-4 py-2 rounded transition-opacity duration-300 ${messageType === "success"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
              }`}
          >
            {message}
          </div>
        )}

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-1">
            Username or Email
          </label>
          <input
            type="text"
            value={userid}
            onChange={(e) => setUserid(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-1">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          onClick={handlelogin}
          className="w-full bg-teal-600 text-white py-2 px-4 rounded-xl shadow hover:bg-teal-700 transition"
        >
          Login
        </button>

        <p className="text-center text-gray-600 mt-6">
          Do not have an account?{" "}
          <button
            onClick={() => navigate("/register")}
            className="text-amber-500 font-semibold hover:underline"
          >
            Register
          </button>
        </p>

        <button
          className="text-center text-red-600 mt-6 hover:underline"
          onClick={() => navigate("/forgot-password")}
        >
          Forgot Password
        </button>
      </div>
    </div>
  );
}
