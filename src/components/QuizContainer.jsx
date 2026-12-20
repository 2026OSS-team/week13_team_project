// QuizContainer.js
import React, { useState, useEffect } from "react";
import Question from "./Question";
import NavigationButtons from "./NavigationButtons";
import ScoreDisplay from "./ScoreDisplay";
import QuizSettings from "./QuizSettings";
import ProgressBar from "./ProgressBar";

function QuizContainer() {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [quizStarted, setQuizStarted] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(30);
  const [showWrongOnly, setShowWrongOnly] = useState(false);
  const [timeLeftList, setTimeLeftList] = useState([]);
  const [bestScore, setBestScore] = useState(null);
  const [isNewBest, setIsNewBest] = useState(false);
  const [lastSettings, setLastSettings] = useState(null);

  useEffect(() => {
    let timer;
    const answered = userAnswers[currentQuestionIndex] !== undefined;
    if (answered) {
      return;
    }
    if (quizStarted && !quizCompleted && timeRemaining > 0) {
      timer = setTimeout(() => setTimeRemaining(timeRemaining - 1), 1000);
    } else if (
      timeRemaining === 0 &&
      timeLeftList[currentQuestionIndex] !== 0
    ) {
      handleNextQuestion();
    }
    return () => clearTimeout(timer);
  }, [
    quizStarted,
    quizCompleted,
    timeRemaining,
    userAnswers,
    currentQuestionIndex,
  ]);

  function decodeHTML(html) {
    var txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
  }

  const fetchQuestions = async (category, difficulty, amount) => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({ amount, type: "multiple" });
      if (category) params.append("category", category);
      if (difficulty) params.append("difficulty", difficulty);

      const response = await fetch(
        `https://opentdb.com/api.php?${params.toString()}`,
      );
      if (response.status === 429) {
        throw new Error("Too many requests. Please wait a few seconds and try again.");
      }
      if (!response.ok) {
        throw new Error("Failed to fetch questions.");
      }
      const data = await response.json();

      if (data.response_code === 5) {
        throw new Error("Too many requests. Please wait a few seconds and try again.");
      }
      if (data.response_code === 1 || (data.results && data.results.length === 0)) {
        throw new Error(
          "Not enough questions for these settings. Try fewer questions or a different category/difficulty.",
        );
      }
      if (data.response_code !== 0) {
        throw new Error("Could not load questions. Please try again.");
      }

      const formattedQuestions = data.results.map((q) => ({
        text: decodeHTML(q.question),
        options: q.incorrect_answers
          .map(decodeHTML)
          .concat(decodeHTML(q.correct_answer))
          .sort(() => Math.random() - 0.5),
        correctAnswer: decodeHTML(q.correct_answer),
      }));
      setQuestions(formattedQuestions);
      setQuizStarted(true);
      setLoading(false);
    } catch (err) {
      setError(
        err instanceof TypeError
          ? "Could not connect. Please check your internet connection."
          : err.message,
      );
      setLoading(false);
    }
  };

  const handleStartQuiz = (category, difficulty, amount) => {
    setLastSettings({ category, difficulty, amount });
    fetchQuestions(category, difficulty, amount);
  };

  const handleRetry = () => {
    if (!lastSettings) return;
    const { category, difficulty, amount } = lastSettings;
    fetchQuestions(category, difficulty, amount);
  };

  const handleBackToSettings = () => {
    setError(null);
  };

  const handleAnswerSelect = (answer) => {
    if (timeRemaining === 0) return;
    const newUserAnswers = [...userAnswers];
    newUserAnswers[currentQuestionIndex] = answer;
    setUserAnswers(newUserAnswers);
  };

  const moveToQuestion = (nextIndex) => {
    const newList = [...timeLeftList];
    newList[currentQuestionIndex] = timeRemaining;
    setTimeLeftList(newList);
    setCurrentQuestionIndex(nextIndex);
    setTimeRemaining(newList[nextIndex] ?? 30);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      moveToQuestion(currentQuestionIndex + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      moveToQuestion(currentQuestionIndex - 1);
    }
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach((question, index) => {
      if (question.correctAnswer === userAnswers[index]) {
        score++;
      }
    });
    return score;
  };

  const getBestKey = ({ category, difficulty, amount }) =>
    `bestScore-${category || "any"}-${difficulty || "any"}-${amount}`;

  useEffect(() => {
    if (!quizCompleted || questions.length === 0 || !lastSettings) return;

    const key = getBestKey(lastSettings);
    let saved = null;
    try {
      saved = JSON.parse(localStorage.getItem(key));
    } catch {
      saved = null;
    }

    const score = calculateScore();
    const percent = Math.round((score / questions.length) * 100);

    if (score > 0 && (!saved || percent > saved.percent)) {
      const newBest = { score, total: questions.length, percent };
      localStorage.setItem(key, JSON.stringify(newBest));
      setBestScore(newBest);
      setIsNewBest(true);
    } else {
      setBestScore(saved);
      setIsNewBest(false);
    }
  }, [quizCompleted]);

  const handleRestartQuiz = () => {
    setQuizStarted(false);
    setQuizCompleted(false);
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setTimeRemaining(30);
    setTimeLeftList([]);
    setShowWrongOnly(false);
    setIsNewBest(false);
  };

  if (loading) {
    return (
      <div className="card p-5 text-center">
        <div
          className="spinner-border text-primary mx-auto mb-3"
          role="status"
        ></div>
        <p className="text-secondary mb-0">Loading questions...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-box card p-4">
        <h2 className="h5 fw-semibold mb-3">Couldn&apos;t start the quiz</h2>
        <div className="alert alert-danger mb-4">{error}</div>
        <div className="d-flex gap-2">
          <button className="btn btn-primary" onClick={handleRetry}>
            Try Again
          </button>
          <button
            className="btn btn-outline-secondary"
            onClick={handleBackToSettings}
          >
            Back to Settings
          </button>
        </div>
      </div>
    );
  }

  if (!quizStarted) {
    return <QuizSettings onStartQuiz={handleStartQuiz} />;
  }

  if (quizCompleted) {
    const score = calculateScore();
    const skipped = questions.filter(
      (_, i) => userAnswers[i] === undefined,
    ).length;

    return (
      <div>
        <ScoreDisplay
          score={score}
          total={questions.length}
          skipped={skipped}
          bestScore={bestScore}
          isNewBest={isNewBest}
        />

        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
          <h2 className="h5 fw-semibold mb-0">Your answers</h2>
          <div className="d-flex gap-2">
            <button
              className="btn btn-outline-secondary"
              onClick={() => setShowWrongOnly(!showWrongOnly)}
            >
              {showWrongOnly ? "Show all" : "Only wrong answers"}
            </button>
            <button className="btn btn-primary" onClick={handleRestartQuiz}>
              Restart quiz
            </button>
          </div>
        </div>

        {questions.map((q, index) => {
          const answer = userAnswers[index];
          const isCorrect = answer === q.correctAnswer;
          if (showWrongOnly && isCorrect) return null;

          const status = isCorrect
            ? "Correct"
            : answer === undefined
              ? "Skipped"
              : "Wrong";
          const badge = isCorrect
            ? "bg-success-subtle text-success-emphasis"
            : answer === undefined
              ? "bg-secondary-subtle text-secondary-emphasis"
              : "bg-danger-subtle text-danger-emphasis";

          return (
            <div key={index} className="card p-3 mb-3">
              <div className="d-flex justify-content-between align-items-center mb-1">
                <span className="text-secondary small">Question {index + 1}</span>
                <span className={`badge rounded-pill ${badge}`}>{status}</span>
              </div>
              <p className="fw-semibold mb-2">{q.text}</p>
              <p className="mb-1">
                Your answer:{" "}
                <span className={isCorrect ? "text-success" : "text-danger"}>
                  {answer || "Not answered"}
                </span>
              </p>
              {!isCorrect && (
                <p className="mb-0">
                  Correct answer:{" "}
                  <span className="text-success">{q.correctAnswer}</span>
                </p>
              )}
            </div>
          );
        })}

        {showWrongOnly && score === questions.length && (
          <div className="card p-3">No wrong answers. Perfect score!</div>
        )}
      </div>
    );
  }

  const answered = userAnswers[currentQuestionIndex] !== undefined;
  const timerColor =
    timeRemaining <= 5
      ? "text-danger"
      : timeRemaining <= 10
        ? "text-warning-emphasis"
        : "";

  return (
    <div className="quiz-container">
      <div className="d-flex justify-content-between align-items-end mb-2">
        <span className="text-secondary">
          Question {currentQuestionIndex + 1} of {questions.length}
        </span>
        <span className={`timer ${timerColor}`}>
          {timeRemaining}
          <small>s</small>
        </span>
      </div>
      <ProgressBar
        current={currentQuestionIndex + 1}
        total={questions.length}
      />

      {timeRemaining === 0 && (
        <p className="text-danger small mt-n2">Time is up for this question</p>
      )}
      {answered && timeRemaining > 0 && (
        <p className="text-secondary small mt-n2">Answered · timer paused</p>
      )}

      <div className="card p-4 mb-4">
        <Question
          question={questions[currentQuestionIndex]}
          selectedAnswer={userAnswers[currentQuestionIndex]}
          onAnswerSelect={handleAnswerSelect}
        />
      </div>

      <NavigationButtons
        currentQuestionIndex={currentQuestionIndex}
        totalQuestions={questions.length}
        onNextQuestion={handleNextQuestion}
        onPreviousQuestion={handlePreviousQuestion}
      />
    </div>
  );
}

export default QuizContainer;
