import { useState } from "react";
import quizData from '../data.json';
import Timer from "./Timer";

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [quizOver, setQuizOver] = useState(false);

  const questions = quizData.questions;

  const handleAnswer = (selectedOption) => {
    setUserAnswers([...userAnswers, selectedOption]);
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setQuizOver(true);
    }
  };

  const handletimer=()=>{
     if (currentIndex + 1 < questions.length) {
    setCurrentIndex(currentIndex + 1);
  } else {
    setQuizOver(true);
  }
  }

  const handleReset = () => {
    setCurrentIndex(0);
    setUserAnswers([]);
    setQuizOver(false);
  };

  const score = userAnswers.reduce((acc, ans, idx) => {
    return ans === questions[idx].answer ? acc + 1 : acc;
  }, 0);

  if (quizOver) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-center px-4">
        <h1 className="text-4xl font-bold text-gray-700 mb-4">{quizData.quiz_title}</h1>
        <h2 className="text-2xl text-green-600 mb-2">Quiz Complete!</h2>
        <p className="text-xl text-gray-600 mb-6">
          Your Score: <span className="font-semibold">{score}</span> / {questions.length}
        </p>
        <button
          onClick={handleReset}
          className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
        >
        
          Reset Quiz
        </button>
      </div>
    );
  }

  return (
    <>
    <Timer key={currentIndex} duration={10} onTimeup={handletimer}/>
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-gray-50 px-4">
      <h1 className="text-4xl font-bold text-gray-700">{quizData.quiz_title}</h1>
      <h2 className="text-2xl text-gray-600 text-center">{questions[currentIndex].question}</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {questions[currentIndex].options.map((option) => (
          <button
            key={option}
            onClick={() => handleAnswer(option)}
            className="px-4 py-2 border border-gray-300 rounded hover:bg-blue-100 transition"
          >
            {option}
          </button>
        ))}
      </div>
    </div>
    </>
  );
}

export default App;
