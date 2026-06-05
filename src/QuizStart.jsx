import React, { useState } from "react";
import Card from "./Card";

function QuizStart({
  quizTitle,
  totalQuestions,
  onStart,
  onViewHistory,
  historyCount,
  customQuizCount,
  customQuizTitle,
  customQuizQuestions
}) {
  const [selectedLevel, setSelectedLevel] = useState(null);

  const handleLevelSelect = (level) => {
    setSelectedLevel(level);
  };

  const handleStartQuiz = () => {
    if (selectedLevel) {
      onStart(selectedLevel);
    } else {
      alert("Please select a difficulty level first!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 text-gray-800">{quizTitle}</h1>
        </div>

        <Card 
          onLevelSelect={handleLevelSelect}
          customQuizCount={customQuizCount}
          customQuizTitle={customQuizTitle}
          customQuizQuestions={customQuizQuestions}
        />

        <div className="text-center mt-8">
          <div className="mb-8 bg-white rounded-xl shadow-lg p-6 max-w-md mx-auto">
            <p className="text-lg mb-4 font-medium text-gray-700">
              Ready to test your knowledge?
            </p>
            <p className="mb-2 text-gray-600">
              You have 10 minutes to complete the quiz
            </p>
            <p className="text-sm text-blue-600 font-medium">
              You get 5 hints to help you during the quiz
            </p>

            {selectedLevel && (
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <p className="text-blue-700 font-medium">
                  Selected: {selectedLevel.title} Level
                </p>
                <p className="text-blue-600 text-sm">
                  {selectedLevel.questions} questions • 10 minutes
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={handleStartQuiz}
              disabled={!selectedLevel}
              className={`px-8 py-4 text-white text-lg font-bold rounded-xl shadow-lg transform transition-all duration-200 ${
                selectedLevel
                  ? "bg-green-500 hover:bg-green-600 hover:-translate-y-1 hover:shadow-xl cursor-pointer"
                  : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              {selectedLevel
                ? `Start ${selectedLevel.title} Quiz`
                : "Select Level to Start"}
            </button>

            <button
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl shadow-lg transform hover:-translate-y-1 transition-all duration-200"
              onClick={onViewHistory}
            >
              View History ({historyCount})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuizStart;