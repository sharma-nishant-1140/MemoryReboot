import React from "react";
import { useNavigate } from "react-router-dom";

export default function DailyChallengeCard({ challenge }) {
  const navigate = useNavigate();

  const challengeMap = {
    "match_up": { label: "Play 1 Match Up Game", route: "/games/matchup" },
    "picture_recall": { label: "Play 1 Picture Recall Game", route: "/games/picture-recall" },
    "odd_one_out": { label: "Play 1 Odd One Out Game", route: "/games/odd-one-out" },
  };

  const handlePlayTask = (taskName) => {
    const task = challengeMap[taskName];
    if (task) {
      navigate(task.route);
    }
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow-md w-full max-w-3xl text-center">
      <h2 className="text-2xl font-bold text-purple-600 mb-4">🎯 Daily Challenge</h2>
      <div className="flex flex-wrap justify-center gap-4">
        {Object.entries(challenge.tasks).map(([taskName, completed]) => (
          <div
            key={taskName}
            className="flex flex-col justify-between items-center p-4 border rounded-xl w-40"
          >
            <span className="mb-2 text-center">{challengeMap[taskName].label}</span>
            {completed ? (
              <span className="text-green-600 font-semibold">✅ Completed</span>
            ) : (
              <button
                onClick={() => handlePlayTask(taskName)}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                Play
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
