import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function ProfileSetup() {
    const [dob, setDob] = useState('');
    const [gender, setGender] = useState('');
    const [profilepic, setProfilepic] = useState(null);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("dob", dob);
        formData.append("gender", gender);
        if (profilepic) {
            formData.append("profile", profilepic);
        }

        try {
            const token = localStorage.getItem("authToken");
            const response = await axios.post("http://localhost:8000/profile/", formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                        Authorization: `Token ${token}`,
                    },
                });
            alert("Profile saved successfully!");
            navigate(`/u/${response.data.username}`);
        }
        catch (error) {
            console.error("Axios Error:", error.message);
            alert("Some error occured! Please try again");
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
            <form
                onSubmit={handleSubmit}
                className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8 flex flex-col gap-6"
            >
                <h2 className="text-3xl font-bold text-gray-800 text-center">Profile Setup</h2>

                <div>
                    <label htmlFor="dob" className="block text-gray-700 font-medium mb-1">
                        Date of Birth
                    </label>
                    <input
                        type="date"
                        name="dob"
                        id="dob"
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none"
                    />
                </div>

                <div>
                    <label htmlFor="gender" className="block text-gray-700 font-medium mb-1">
                        Gender
                    </label>
                    <select
                        name="gender"
                        id="gender"
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none"
                    >
                        <option value="N">Prefer Not to Say</option>
                        <option value="M">Male</option>
                        <option value="F">Female</option>
                        <option value="O">Others</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="profilepic" className="block text-gray-700 font-medium mb-1">
                        Profile Photo
                    </label>
                    <input
                        type="file"
                        name="profilepic"
                        id="profilepic"
                        accept="image/*"
                        onChange={(e) => setProfilepic(e.target.files[0])}
                        className="w-full text-gray-700"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-teal-600 text-white py-2 px-4 rounded-xl shadow hover:bg-teal-700 transition font-semibold"
                >
                    Save
                </button>
            </form>
        </div>
    )
};