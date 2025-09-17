import { useEffect, useState, useRef } from "react";
import useDailyChallenge from "../hooks/useDailyChallenge";

export default function Matchup() {
    const images = [
        "apple.png", "banana.png", "grape-fruit.png", "lemon.png",
        "mango.png", "orange.png", "strawberry.png", "watermelon.png"
    ];

    const [cards, setCards] = useState([]);
    const [flipped, setFlipped] = useState([]);
    const [selected, setSelected] = useState([]);
    const [timer, setTimer] = useState(60);
    const [points, setPoints] = useState(0);
    const [message, setMessage] = useState("");
    const [gameState, setGameState] = useState("notStarted");
    const timerRef = useRef(null);

    const { completeDailyChallenge } = useDailyChallenge();

    const resetGame = () => {
        clearInterval(timerRef.current);
        setTimer(60);
        setPoints(0);
        setMessage("");
        setSelected([]);
        setFlipped([]);
    };

    const handleStart = () => {
        resetGame();
        setGameState("running");

        const imagePairs = [...images, ...images];
        for (let i = imagePairs.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [imagePairs[i], imagePairs[j]] = [imagePairs[j], imagePairs[i]];
        }
        setCards(imagePairs);
        setFlipped(Array(16).fill(false));

        timerRef.current = setInterval(() => {
            setTimer(prev => {
                if (prev <= 1) {
                    clearInterval(timerRef.current);
                    setGameState("ended");
                    setMessage("Time's up! Game over.");
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    };

    const handleResign = () => {
        clearInterval(timerRef.current);
        setGameState("ended");
        setMessage("You resigned! Game over.");
        setTimer(60);
    };

    const handleFlip = (index) => {
        if (selected.length === 2 || flipped[index] || gameState !== "running") return;

        const newFlipped = [...flipped];
        newFlipped[index] = true;
        setFlipped(newFlipped);

        const newSelected = [...selected, index];
        setSelected(newSelected);

        if (newSelected.length === 2) {
            const [first, second] = newSelected;
            if (cards[first] === cards[second]) {
                setPoints(prev => prev + 100);
                setSelected([]);
                if (newFlipped.every(Boolean)) {
                    clearInterval(timerRef.current);
                    setMessage(`You win! Time left: ${timer}s`);
                    setGameState("ended");
                    completeDailyChallenge("match_up");
                }
            } else {
                setTimeout(() => {
                    const resetFlipped = [...newFlipped];
                    resetFlipped[first] = false;
                    resetFlipped[second] = false;
                    setFlipped(resetFlipped);
                    setSelected([]);
                }, 800);
            }
        }
    };

    useEffect(() => {
        return () => clearInterval(timerRef.current);
    }, []);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-200 to-blue-200 p-4">
            <div className="text-xl font-semibold mb-4">Timer: {timer}s</div>
            <div className="text-xl font-semibold mb-4">Points: {points}</div>

            {message && (
                <div
                    style={{
                        margin: "10px auto",
                        padding: "10px 20px",
                        borderRadius: "8px",
                        backgroundColor: "#f0f4ff",
                        border: "1px solid #ccc",
                        fontWeight: "bold",
                        width: "fit-content",
                    }}
                >
                    {message}
                </div>
            )}

            <div className="grid grid-cols-4 gap-4">
                {cards.map((img, index) => (
                    <div
                        key={index}
                        className="w-24 h-24 perspective cursor-pointer"
                        onClick={() => handleFlip(index)}
                    >
                        <div
                            className={`relative w-full h-full duration-500 transform-style-preserve-3d ${flipped[index] ? "rotate-y-180" : ""
                                }`}
                            style={{ transformStyle: "preserve-3d" }}
                        >
                            <div className="absolute w-full h-full bg-purple-500 rounded-lg flex items-center justify-center backface-hidden">
                                <span className="text-2xl font-bold text-white">?</span>
                            </div>
                            <div
                                className="absolute w-full h-full rounded-lg backface-hidden rotate-y-180 flex items-center justify-center bg-white bg-cover bg-center shadow-md"
                                style={{ backgroundImage: `url(/assets/matchup_images/${img})` }}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>

            {(gameState === "notStarted" || gameState === "ended") && (
                <button
                    className="mt-6 px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
                    onClick={handleStart}
                >
                    Start
                </button>
            )}

            {gameState === "running" && (
                <button
                    className="mt-6 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition ml-4"
                    onClick={handleResign}
                >
                    Resign
                </button>
            )}
        </div>
    );
}
