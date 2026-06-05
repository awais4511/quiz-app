import React from 'react';

function QuizResult({
  quizTitle,
  currentScore,
  totalQuestions,
  timeUp,
  hints,
  onReset,
  onViewHistory,
  historyCount
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-4">
      <h1 className="text-3xl font-bold mb-4">
        {quizTitle}
      </h1>
      <h2 className="text-xl text-green-600 mb-2">
        {timeUp ? "Time's Up!" : "Quiz Complete!"}
      </h2>
      <p className="text-lg mb-2">
        Your Score: <span className="font-bold">{currentScore}</span> / {totalQuestions}
      </p>
      <p className="mb-2">
        Percentage: {Math.round((currentScore / totalQuestions) * 100)}%
      </p>
      <p className="mb-6">
        Hints Used: {5 - hints}/5
      </p>
      <div className="flex gap-4">
        <button
          onClick={onReset}
          className="px-4 py-2 bg-blue-500 text-white"
        >
          Reset Quiz
        </button>
        <button 
          className="px-4 py-2 bg-green-500 text-white" 
          onClick={onViewHistory}
        >
          View History ({historyCount})
        </button>
      </div>
    </div>
  );
}

export default QuizResult;