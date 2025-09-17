import React, { useState, useRef, useEffect } from "react";
import useDailyChallenge from "../hooks/useDailyChallenge";

export default function OddOneOut() {
    const images = [
        "brain.png", "speaker.png", "workout.png", "earth.png",
        "camera.png", "headphones.png", "happy_sun.png", "happy.png"
    ];

    const [cards, setCards] = useState([]);
    const [displayCards, setDisplayCards] = useState([]);
    const [currentCardIndex, setCurrentCardIndex] = useState(-1);
    const [gameState, setGameState] = useState("notStarted");
    const [message, setMessage] = useState("");
    const [round, setRound] = useState(0);
    const [points, setPoints] = useState(0);
    const [guessLocked, setGuessLocked] = useState(false);

    const timerRef = useRef(null);

    const { completeDailyChallenge } = useDailyChallenge();

    const shuffleArray = (arr) => [...arr].sort(() => Math.random() - 0.5);

    const startRound = () => {
        setMessage("");
        const shuffled = shuffleArray(images);
        const selectedCards = shuffled.slice(0, 6);
        setCards(selectedCards);
        setDisplayCards([]);
        setGameState("memorize");
        setCurrentCardIndex(0);

        let idx = 0;
        timerRef.current = setInterval(() => {
            idx++;
            if (idx < 5) {
                setCurrentCardIndex(idx);
            } else {
                clearInterval(timerRef.current);
                setDisplayCards(shuffleArray(selectedCards));
                setGameState("guess");
            }
        }, 2000);
    };

    useEffect(() => {
        return () => clearInterval(timerRef.current);
    }, []);

    const handleGuess = (card) => {
        if (guessLocked) return;
            setGuessLocked(true);
        if (card === cards[5]) {
            setMessage("✅ Correct! That’s the odd one!");
            setPoints((prev) => prev + 100);
        } else {
            setMessage("❌ Wrong, the odd one was different.");
        }

        setTimeout(() => {
            if (round < 2) {
                setRound((prev) => prev + 1);
                setGuessLocked(false);
                startRound();
            } else {
                setGameState("finished");
                completeDailyChallenge("odd_one_out");
                setMessage("");
                setGuessLocked(false);
            }
        }, 2000);
    };

    const startGame = () => {
        setRound(0);
        setPoints(0);
        startRound();
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
            <h1 className="text-3xl font-bold mb-6 text-gray-700">🌟 Odd One Out 🌟</h1>

            <p className="mb-4 text-xl font-semibold text-gray-800">
                Points: {points}
            </p>

            {gameState === "notStarted" && (
                <button
                    onClick={startGame}
                    className="px-6 py-3 bg-blue-500 text-white text-lg rounded-lg shadow-lg hover:bg-blue-600 transition"
                >
                    Start Game
                </button>
            )}

            {gameState === "memorize" && currentCardIndex !== -1 && (
                <div className="flex flex-col items-center">
                    <p className="mb-4 text-lg text-gray-700">
                        Round {round + 1} — Memorize this card...
                    </p>
                    <img
                        src={`/assets/odd_one_out_images/${cards[currentCardIndex]}`}
                        alt=""
                        className="w-40 h-40 object-contain shadow-lg rounded-xl bg-white p-4"
                    />
                </div>
            )}

            {gameState === "guess" && (
                <div className="flex flex-col items-center">
                    <p className="mb-4 text-lg text-gray-700">
                        Round {round + 1} — Which one is the odd one?
                    </p>
                    <div className="grid grid-cols-3 gap-6">
                        {displayCards.map((card, idx) => (
                            <img
                                key={idx}
                                src={`/assets/odd_one_out_images/${card}`}
                                alt=""
                                className="w-32 h-32 border-2 border-gray-300 cursor-pointer hover:scale-110 hover:border-blue-500 transition rounded-xl shadow-md bg-white p-2"
                                onClick={() => handleGuess(card)}
                            />
                        ))}
                    </div>
                </div>
            )}

            {gameState === "finished" && (
                <div className="text-center">
                    <h2 className="text-2xl font-bold mt-6 text-green-600">🎉 Game Over!</h2>
                    <p className="text-gray-700">You completed all 3 rounds.</p>
                    <p className="text-lg font-semibold text-gray-800">
                        Final Score: {points} 🏆
                    </p>
                    <button
                        onClick={startGame}
                        className="mt-4 px-6 py-3 bg-green-500 text-white text-lg rounded-lg shadow-lg hover:bg-green-600 transition"
                    >
                        Play Again
                    </button>
                </div>
            )}

            {message && (
                <p className="mt-6 text-xl font-semibold text-gray-800">{message}</p>
            )}
        </div>
    );
}
