import React from 'react';

function QuizHistory({ history, onBack }) {
  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Quiz History</h1>
          <button
            onClick={onBack}
            className="px-4 py-2 bg-blue-500 text-white"
          >
            Back to Quiz
          </button>
        </div>

        {history.length === 0 ? (
          <div className="text-center mt-8">
            <p className="text-lg">No quiz attempts yet!</p>
            <p className="text-sm mt-2">Complete a quiz first to see your history here</p>
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((attempt, index) => (
              <div key={attempt.id} className="bg-white border p-4">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="text-lg font-bold">
                      Attempt #{history.length-index}
                    </h3>
                    <p className="text-sm">{attempt.date}</p>
                    {attempt.timeUp && (
                      <span className="bg-red-200 text-red-800 text-xs px-2 py-1 mt-1 inline-block">
                        Time Up
                      </span>
                    )}
                    <div className="text-sm mt-1">
                      Hints Used: {attempt.hintsUsed || 0}/5
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold">
                      {attempt.score}/{attempt.totalQuestions}
                    </div>
                    <div className="text-sm">
                      {Math.round((attempt.score / attempt.totalQuestions) * 100)}%
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h4 className="font-bold mb-2">Questions:</h4>
                  <div className="space-y-2">
                    {attempt.answers.map((ans, idx) => (
                      <div 
                        key={idx} 
                        className={`p-2 border-l-4 ${
                          ans.isCorrect ? 'border-green-500 bg-green-100' : 'border-red-500 bg-red-100'
                        }`}
                      >
                        <div className="font-medium mb-1">
                          Q{idx + 1}: {ans.question}
                        </div>
                        <div className="text-sm">
                          <span>Your Answer: </span>
                          <span className={ans.isCorrect ? 'text-green-600 font-bold' : 'text-red-600 font-bold'}>
                            {ans.selectedAnswer}
                          </span>
                          {!ans.isCorrect && (
                            <>
                              <span className="ml-4">Correct: </span>
                              <span className="text-green-600 font-bold">{ans.correctAnswer}</span>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default QuizHistory;