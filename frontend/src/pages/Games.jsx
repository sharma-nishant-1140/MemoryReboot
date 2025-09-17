import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DailyChallengeCard from "../components/DailyChallenge";

export default function Games() {
    const navigate = useNavigate();
    const [challenge, setChallenge] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem("authToken");
        axios.get("http://localhost:8000/daily-challenge/", {
            headers: { Authorization: `Token ${token}` }
        })
            .then(res => {
                console.log(res.data);
                setChallenge(res.data);
            })
            .catch(err => console.error(err));
    }, []);

    const games = [
        {
            name: "Match Up",
            img: "/assets/games/match_up.png",
            route: "/games/matchup",
        },
        {
            name: "Picture Recall",
            img: "/assets/games/picture_recall.png",
            route: "/games/picture-recall",
        },
        {
            name: "Odd One Out",
            img: "/assets/games/odd_one_out.png",
            route: "/games/odd-one-out",
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 flex flex-col items-center p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Choose a Game</h1>

            <div className="flex flex-col items-center p-6">
                {challenge && <DailyChallengeCard challenge={challenge} />}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                {games.map((game, idx) => (
                    <div
                        key={idx}
                        onClick={() => navigate(game.route)}
                        className="cursor-pointer bg-white rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:scale-105 p-4 flex flex-col items-center"
                    >
                        <img
                            src={game.img}
                            alt={game.name}
                            className="w-64 h-40 object-cover rounded-lg"
                        />
                        <h2 className="text-xl font-semibold mt-4">{game.name}</h2>
                    </div>
                ))}
            </div>
        </div>
    );
}
