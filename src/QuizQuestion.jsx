import React from 'react';
import Timer from './Timer.jsx';

function QuizQuestion({
  quizTitle,
  question,
  currentIndex,
  totalQuestions,
  userAnswers,
  hints,
  showHint,
  usedHints,
  isSubmitting,
  onAnswer,
  onHint,
  onNext,
  onBack,
  onSubmit,
  onTimeUp,
  quizStart,
  quizOver
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 p-4">
      
      {quizStart && !quizOver && (
        <div className="fixed top-4 right-4">
          <Timer
            duration={2*60} 
            onTimeup={onTimeUp}
            autoStart={true} 
          />
        </div>
      )}

      <div className=" flex fixed top-4 left-4 bg-white border">
        <div className="text-xl mb-1">Hints Remaining : </div>
        <div className="text-xl text-gray-400">{hints}/5</div>
      </div>
      
      <h1 className="text-3xl font-bold">
        {quizTitle}
      </h1>
      <h2 className="text-xl text-center">
        Question {currentIndex + 1} of {totalQuestions}
      </h2>
      <h3 className="text-lg text-center max-w-3xl">
        {question.question}
      </h3>

      {question.hint && (
        <div className="w-full max-w-2xl">
          <div className="flex justify-center mb-4">
            <button
              onClick={onHint}
              disabled={hints === 0 || usedHints.includes(currentIndex)}
              className={`px-4 py-2 text-white ${
                hints === 0 || usedHints.includes(currentIndex)
                  ? 'bg-gray-400'
                  : 'bg-yellow-500'
              }`}
            >
              {usedHints.includes(currentIndex) 
                ? 'Hint Used' 
                : hints === 0 
                  ? 'No Hints Left'
                  : 'Get Hint'
              }
            </button>
          </div>
          
          {showHint && (
            <div className="bg-yellow-100 border-l-4 border-yellow-400 p-4 mb-6">
              <p className="text-sm font-bold mb-1">Hint:</p>
              <p>{question.hint}</p>
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
        {question.options.map((option) => (
          <button
            key={option}
            onClick={() => onAnswer(option)}
            className={`px-4 py-3 border text-left ${
              userAnswers[currentIndex] === option
                ? "bg-blue-500 text-white border-blue-500"
                : "border-gray-300 hover:bg-blue-50"
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="flex justify-between w-full max-w-md mt-6">
        <button
          onClick={onBack}
          disabled={currentIndex === 0}
          className={`px-4 py-2 ${
            currentIndex === 0 
              ? 'bg-gray-300 text-gray-500'
              : 'bg-white text-black border border-gray-300'
          }`}
        >
          ← Back
        </button>
        <button
          onClick={onNext}
          disabled={isSubmitting}
          className={`px-4 py-2 ${
            isSubmitting ? 'bg-gray-400' : 'bg-blue-500'
          } text-white`}
        >
          {currentIndex === totalQuestions - 1 ? 'Finish' : 'Next →'}
        </button>
      </div>

      <button
        onClick={onSubmit}
        disabled={isSubmitting}
        className={`mt-4 px-4 py-2 ${
          isSubmitting ? 'bg-gray-400' : 'bg-green-500'
        } text-white`}
      >
        {isSubmitting ? 'Submitting...' : 'Submit Quiz'}
      </button>
    </div>
  );
}

export default QuizQuestion;
