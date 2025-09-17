import { useEffect, useState, useRef } from "react";
import useDailyChallenge from "../hooks/useDailyChallenge";

export default function PictureRecall() {
    const images = [
        "baby-crib.png", "book.png", "books.png", "chair.png",
        "chamaeleon.png", "desk-lamp.png", "dustbin.png", "earthenware.png",
        "frog.png", "frying-pan.png", "happy.png", "lamp.png",
        "office-chair.png", "shark.png", "mouse.png", "vacuum.png",
        "vacum-cleaner.png", "turtle.png"
    ];

    const [cards, setCards] = useState([]);
    const [currentTarget, setCurrentTarget] = useState(null);
    const [message, setMessage] = useState("");
    const [points, setPoints] = useState(0);
    const [round, setRound] = useState(0);
    const [memorizeTimer, setMemorizeTimer] = useState(10);
    const [guessTimer, setGuessTimer] = useState(10);
    const [gameState, setGameState] = useState("notStarted");
    const [flipped, setFlipped] = useState([]);

    const { completeDailyChallenge } = useDailyChallenge();

    const timerRef = useRef(null);

    const startRound = () => {
        setMessage("");
        setFlipped(Array(6).fill(false));
        const shuffled = [...images].sort(() => 0.5 - Math.random());
        const selectedCards = shuffled.slice(0, 6);
        setCards(selectedCards);
        setGameState("memorize");
        setMemorizeTimer(10);

        timerRef.current = setInterval(() => {
            setMemorizeTimer(prev => {
                if (prev <= 1) {
                    clearInterval(timerRef.current);
                    startGuess(selectedCards);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    };

    const startGuess = (selectedCards) => {
        setGameState("guess");
        setGuessTimer(10);
        const targetIndex = Math.floor(Math.random() * selectedCards.length);
        setCurrentTarget(selectedCards[targetIndex]);

        timerRef.current = setInterval(() => {
            setGuessTimer(prev => {
                if (prev <= 1) {
                    clearInterval(timerRef.current);
                    setMessage("Time's up for this round!");
                    nextRound();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    };

    const handleGuess = (index) => {
        if (gameState !== "guess" || flipped[index]) return;

        const newFlipped = [...flipped];
        newFlipped[index] = true;
        setFlipped(newFlipped);

        if (cards[index] === currentTarget) {
            setPoints(prev => prev + 100);
            setMessage("Correct!");
        } else {
            setMessage("Wrong!");
        }

        clearInterval(timerRef.current);
        setTimeout(() => nextRound(), 1000);
    };

    const nextRound = () => {
        if (round + 1 < 5) {
            setRound(prev => prev + 1);
            setTimeout(() => startRound(), 1000);
        } else {
            setGameState("ended");
            setMessage(`Game over! Total points: ${points}`);
            completeDailyChallenge("picture_recall");
        }
    };

    const handleStartGame = () => {
        setRound(0);
        setPoints(0);
        startRound();
    };

    useEffect(() => {
        return () => clearInterval(timerRef.current);
    }, []);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-200 to-blue-200 p-4">
            <div className="text-xl font-semibold mb-2">Round: {round + 1}/5</div>
            <div className="text-xl font-semibold mb-2">
                {gameState === "memorize" ? `Memorize Timer: ${memorizeTimer}s` : `Guess Timer: ${guessTimer}s`}
            </div>
            <div className="text-xl font-semibold mb-4">Points: {points}</div>

            {message && <div className="mb-4 p-2 bg-white rounded shadow">{message}</div>}

            <div className="grid grid-cols-3 gap-6">
                {cards.map((img, idx) => {
                    const isFlipped = gameState === "memorize" || gameState === "guess" && flipped[idx];
                    return (
                        <div
                            key={idx}
                            className="w-36 h-36 perspective cursor-pointer"
                            onClick={() => handleGuess(idx)}
                        >
                            <div
                                className={`relative w-full h-full duration-500 transform-style-preserve-3d ${isFlipped ? "rotate-y-180" : ""}`}
                                style={{ transformStyle: "preserve-3d" }}
                            >
                                <div className="absolute w-full h-full bg-cyan-400 rounded-lg flex items-center justify-center backface-hidden shadow-lg">
                                    <span className="text-3xl font-bold">?</span>
                                </div>

                                <div
                                    className="absolute w-full h-full rounded-lg backface-hidden rotate-y-180 shadow-lg"
                                    style={{
                                        backgroundImage: `url(/assets/picture_recall_images/${img})`,
                                        backgroundSize: "cover",
                                        backgroundPosition: "center",
                                        backgroundColor: "white"
                                    }}
                                ></div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {gameState === "notStarted" || gameState === "ended" ? (
                <button
                    className="mt-6 px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
                    onClick={handleStartGame}
                >
                    Start Game
                </button>
            ) : null}

            {gameState === "guess" && currentTarget && (
                <div className="mt-4 text-lg font-semibold flex flex-col items-center">
                    <span>Click the card that had this image:</span>
                    <div
                        className="w-24 h-24 rounded-lg shadow mt-2 bg-cover bg-center"
                        style={{ backgroundImage: `url(/assets/picture_recall_images/${currentTarget})` }}
                    ></div>
                </div>
            )}
        </div>
    );
}
