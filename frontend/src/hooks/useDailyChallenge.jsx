import axios from "axios";

export default function useDailyChallenge() {
    const completeDailyChallenge = async (taskName) => {
        try {
            const token = localStorage.getItem("authToken");
            const res = await axios.post(
                "http://localhost:8000/daily-challenge/complete/",
                { task: taskName },
                { headers: { Authorization: `Token ${token}` } }
            );
            return res.data;
        } catch (err) {
            console.error("❌ Error completing challenge:", err);
            throw err;
        }
    };


    return { completeDailyChallenge };
}