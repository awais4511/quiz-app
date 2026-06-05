import React, { useState } from "react";
import quizData from "../data.json";
import beginnerData from "../beginner.json";
import intermediateData from "../intermediate.json";
import QuizStart from "./QuizStart.jsx";
import QuizQuestion from "./QuizQuestion.jsx";
import QuizResult from "./QuizResult.jsx";
import QuizHistory from "./QuizHistory.jsx";
import CustomQuiz from "./CustomQuiz.jsx";

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [quizOver, setQuizOver] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [history, setHistory] = useState([]);
  const [hints, setHints] = useState(5);
  const [showHint, setShowHint] = useState(false);
  const [usedHints, setUsedHints] = useState([]);
  const [timeUp, setTimeUp] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [quizLevel, setQuizLevel] = useState(null);
  const [quizStart, setQuizStart] = useState(false);
  const [showCustomQuizForm, setShowCustomQuizForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [customQuizData, setCustomQuizData] = useState({
    quiz_title: "Custom Quiz",
    questions: [],
  });

  let questions = [];
  let quizTitle = "";

  if (quizLevel?.title === "Beginner") {
    questions = beginnerData.questions;
    quizTitle = beginnerData.quiz_title;
  } else if (quizLevel?.title === "Intermediate") {
    questions = intermediateData.questions;
    quizTitle = intermediateData.quiz_title;
  } else if (quizLevel?.title === "Advanced") {
    questions = quizData.questions;
    quizTitle = quizData.quiz_title;
  } else if (
    quizLevel?.title === "Custom Quiz" ||
    quizLevel?.title === customQuizData.quiz_title
  ) {
    questions = customQuizData.questions;
    quizTitle = customQuizData.quiz_title;
  }

  const handleSaveCustomQuestion = (newQuestion) => {
    setCustomQuizData((prev) => {
      let updatedTitle = prev.quiz_title;
      if (newQuestion.quizTitle && prev.questions.length === 0) {
        updatedTitle = newQuestion.quizTitle;
      }
      const { quizTitle, ...questionData } = newQuestion;
      return {
        ...prev,
        quiz_title: updatedTitle,
        questions: [...prev.questions, questionData],
      };
    });
  };

  const handleStart = (level) => {
    setQuizLevel(level);
    if (
      level.title === "Custom Quiz" ||
      level.title === customQuizData.quiz_title
    ) {
      if (customQuizData.questions.length > 0) {
        setQuizStart(true);
      } else {
        setShowCustomQuizForm(true);
      }
    } else {
      setQuizStart(true);
    }
  };

  const handleCustomQuizComplete = () => {
    setShowCustomQuizForm(false);
    setQuizStart(true);
    setQuizLevel({
      title: customQuizData.quiz_title,
      questions: customQuizData.questions.length,
    });
  };

  const handleAnswer = (selectedOption) => {
    const updatedAnswers = [...userAnswers];
    updatedAnswers[currentIndex] = selectedOption;
    setUserAnswers(updatedAnswers);
  };

  const handleHint = () => {
    if (hints > 0 && !usedHints.includes(currentIndex)) {
      setHints(hints - 1);
      setShowHint(true);
      setUsedHints([...usedHints, currentIndex]);
    }
  };

  const score = (answers) => {
    return answers.reduce((acc, ans, idx) => {
      return ans === questions[idx].answer ? acc + 1 : acc;
    }, 0);
  };

  const handleNext = () => {
    if (!userAnswers[currentIndex]) {
      alert("Please select an answer before proceeding.");
      return;
    }
    setShowHint(false);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowHint(usedHints.includes(currentIndex + 1));
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setShowHint(usedHints.includes(currentIndex - 1));
    }
  };

  const submitQuizData = () => {
    if (hasSubmitted) return;

    setHasSubmitted(true);
    setIsSubmitting(true);
    setQuizOver(true);

    const finalAnswers = [...userAnswers];
    for (let i = finalAnswers.length; i < questions.length; i++) {
      finalAnswers[i] = "";
    }
    setUserAnswers(finalAnswers);

    const finalScore = score(finalAnswers);
    const attempt = {
      id: Date.now(),
      level: quizLevel?.title,
      date: new Date().toLocaleString(),
      score: finalScore,
      totalQuestions: questions.length,
      timeUp: timeUp,
      hintsUsed: 5 - hints,
      answers: finalAnswers.map((answer, idx) => ({
        question: questions[idx].question,
        selectedAnswer: answer || "No Answer",
        correctAnswer: questions[idx].answer,
        isCorrect: answer === questions[idx].answer,
      })),
    };

    setHistory((prev) => [...prev, attempt]);
    setIsSubmitting(false);
  };

  const handleSubmit = () => {
    if (!hasSubmitted) {
      submitQuizData();
    }
  };

  const handleTimeUp = () => {
    if (!hasSubmitted) {
      setTimeUp(true);
      submitQuizData();
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setUserAnswers([]);
    setQuizOver(false);
    setShowHistory(false);
    setQuizStart(false);
    setShowCustomQuizForm(false);
    setHints(5);
    setShowHint(false);
    setUsedHints([]);
    setTimeUp(false);
    setIsSubmitting(false);
    setHasSubmitted(false);
    setQuizLevel(null);
  };

  const currentScore = score(userAnswers);

  if (showCustomQuizForm) {
    return (
      <CustomQuiz
        onSave={handleSaveCustomQuestion}
        onComplete={handleCustomQuizComplete}
        onBack={() => setShowCustomQuizForm(false)}
        questionsAdded={customQuizData.questions.length}
      />
    );
  }

  if (showHistory) {
    return (
      <QuizHistory history={history} onBack={() => setShowHistory(false)} />
    );
  }

  if (quizOver) {
    return (
      <QuizResult
        quizTitle={quizTitle}
        currentScore={currentScore}
        totalQuestions={questions.length}
        timeUp={timeUp}
        hints={hints}
        onReset={handleReset}
        onViewHistory={() => setShowHistory(true)}
        historyCount={history.length}
      />
    );
  }

  if (!quizStart) {
    return (
      <QuizStart
        quizTitle="Programming Quiz"
        totalQuestions={questions.length}
        onStart={handleStart}
        onViewHistory={() => setShowHistory(true)}
        historyCount={history.length}
        customQuizCount={customQuizData.questions.length}
        customQuizTitle={customQuizData.quiz_title}
        customQuizQuestions={customQuizData.questions}
      />
    );
  }

  return (
    <QuizQuestion
      quizTitle={quizTitle}
      question={questions[currentIndex]}
      currentIndex={currentIndex}
      totalQuestions={questions.length}
      userAnswers={userAnswers}
      hints={hints}
      showHint={showHint}
      usedHints={usedHints}
      isSubmitting={isSubmitting}
      onAnswer={handleAnswer}
      onHint={handleHint}
      onNext={handleNext}
      onBack={handleBack}
      onSubmit={handleSubmit}
      onTimeUp={handleTimeUp}
      quizStart={quizStart}
      quizOver={quizOver}
    />
  );
}

export default App;
