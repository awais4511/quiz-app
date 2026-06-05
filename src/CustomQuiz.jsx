import React, { useState } from "react";

const CustomQuiz = ({ onSave, onComplete, onBack }) => {
  const [quizTitle, setQuizTitle] = useState("Custom Quiz");
  const [question, setQuestion] = useState("");
  const [hint, setHint] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [answer, setAnswer] = useState("");
  const [questions, setQuestions] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null); 

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!question) {
      alert("Please enter a question!");
      return;
    }

    if (!answer) {
      alert("Please enter the correct answer!");
      return;
    }

    if (!options.includes(answer)) {
      alert("Correct answer must be one of the provided options!");
      return;
    }

    const filledOptions = options.filter((opt) => opt !== "");
    const uniqueOptions = new Set(filledOptions);

    if (filledOptions.length !== uniqueOptions.size) {
      alert("Options must be unique. Please remove duplicates!");
      return;
    }

    let duplicateQuestion = false;
    for (let i = 0; i < questions.length; i++) {
      if (
        i !== editingIndex && 
        questions[i].question.toLowerCase() === question.toLowerCase()
      ) {
        duplicateQuestion = true;
        break;
      }
    }

    if (duplicateQuestion) {
      alert("Plesae already exist with question");
      return;
    }

    const newQuestion = {
      question: question,
      hint: hint,
      options: filledOptions,
      answer: answer,
      quizTitle: questions.length === 0 ? quizTitle : undefined,
    };

    if (editingIndex !== null) {
      const updated = [...questions];
      updated[editingIndex] = newQuestion;
      setQuestions(updated);
      setEditingIndex(null);
    } else {
      onSave(newQuestion);
      setQuestions([...questions, newQuestion]);
    }

    setQuestion("");
    setHint("");
    setOptions(["", "", "", ""]);
    setAnswer("");
  };

  const handleCompleteQuiz = () => {
    if (questions.length >= 3) {
      onComplete();
    } else {
      alert("Please add at least 3 questions to complete the quiz!");
    }
  };

  const handleEdit = (idx) => {
    const q = questions[idx];
    setEditingIndex(idx);
    setQuestion(q.question);
    setHint(q.hint);
    setOptions(
      q.options.length === 4 ? q.options : [...q.options, "", "", "", ""].slice(0, 4)
    );
    setAnswer(q.answer);
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-6 space-y-6">
      <div className="w-full max-w-lg flex justify-between items-center bg-white shadow-md rounded-xl px-4 py-2">
        <button
          onClick={onBack}
          className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg"
        >
          ← Back
        </button>
        <h2 className="text-lg font-semibold text-gray-700">
          Questions Added: {questions.length}/3
        </h2>
      </div>

      <div className="w-full max-w-lg bg-gray-200 rounded-full h-2 mt-2">
        <div
          className="bg-blue-500 h-2 rounded-full transition-all duration-300"
          style={{ width: `${(questions.length / 3) * 100}%` }}
        ></div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg bg-white shadow-lg rounded-2xl p-6 space-y-5"
      >
        <h1 className="text-2xl font-bold text-center text-yellow-700">
          Create Your Quiz
        </h1>

        {questions.length === 0 && (
          <input
            type="text"
            value={quizTitle}
            onChange={(e) => setQuizTitle(e.target.value)}
            placeholder="Enter Quiz Title"
            className="w-full p-3 border border-gray-300 rounded-xl"
            required
          />
        )}

        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Enter your question"
          className="w-full p-3 border border-gray-300 rounded-xl"
          required
        />

        <input
          type="text"
          value={hint}
          onChange={(e) => setHint(e.target.value)}
          placeholder="Enter hint (optional)"
          className="w-full p-3 border border-gray-300 rounded-xl"
        />

        <div className="grid grid-cols-2 gap-3">
          {options.map((opt, idx) => (
            <input
              key={idx}
              type="text"
              value={opt}
              onChange={(e) => handleOptionChange(idx, e.target.value)}
              placeholder={`Option ${idx + 1}`}
              className="p-3 border border-gray-300 rounded-xl"
              required
            />
          ))}
        </div>

        <input
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-xl"
          required
          placeholder="Correct Answer (must match one option exactly)"
        />

        <button
          type="submit"
          disabled={questions.length >= 3 && editingIndex === null}
          className={`w-full py-3 rounded-xl font-semibold ${
            questions.length >= 3 && editingIndex === null
              ? "bg-gray-400 text-gray-600 cursor-not-allowed"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          {editingIndex !== null ? "Update Question" : questions.length >= 3 ? "Maximum Questions Added" : "Add Question"}
        </button>
      </form>

      {questions.length > 0 && (
        <div className="w-full max-w-lg bg-white shadow-lg rounded-2xl p-6 space-y-4">
          <h2 className="text-xl font-bold text-gray-700">Added Questions</h2>
          {questions.map((q, idx) => (
            <div
              key={idx}
              className="p-4 border border-gray-200 rounded-xl space-y-2"
            >
              <p className="font-semibold">
                {idx + 1}. {q.question}
              </p>
              <p className="text-sm text-gray-500">Hint: {q.hint || "N/A"}</p>
              <ul className="list-disc list-inside text-gray-700">
                {q.options.map((opt, i) => (
                  <li
                    key={i}
                    className={
                      opt === q.answer ? "font-bold text-green-600" : ""
                    }
                  >
                    {opt} {opt === q.answer && "✓"}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleEdit(idx)}
                className="px-3 py-1 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
              >
                Edit
              </button>
            </div>
          ))}

          {questions.length >= 3 && (
            <button
              onClick={handleCompleteQuiz}
              className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700"
            >
              Complete Quiz & Start Playing ({questions.length} questions)
            </button>
          )}

          {questions.length < 3 && (
            <p className="text-center text-gray-600">
              Add {3 - questions.length} more question
              {3 - questions.length !== 1 ? "s" : ""} to complete the quiz
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default CustomQuiz;
