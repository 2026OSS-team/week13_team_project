import React, { useState, useEffect } from "react";

const defaultCategories = [
  { id: 9, name: "General Knowledge" },
  { id: 18, name: "Science: Computers" },
  { id: 23, name: "History" },
];

const difficulties = ["easy", "medium", "hard"];
const amounts = [5, 10, 20];

function QuizSettings({ onStartQuiz }) {
  const [categories, setCategories] = useState(defaultCategories);
  const [categoryLoading, setCategoryLoading] = useState(true);
  const [category, setCategory] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [amount, setAmount] = useState(10);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("https://opentdb.com/api_category.php");
        if (!response.ok) {
          throw new Error("Failed to fetch categories");
        }
        const data = await response.json();
        setCategories(data.trivia_categories);
      } catch (err) {
        console.error(err);
        setCategories(defaultCategories);
      } finally {
        setCategoryLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const handleStart = () => {
    onStartQuiz(category, difficulty, amount);
  };

  const categoryName =
    categories.find((cat) => String(cat.id) === category)?.name || "Any category";
  const difficultyName = difficulty || "any difficulty";
  const minutes = Math.ceil((amount * 30) / 60);

  return (
    <div className="quiz-settings">
      <h1 className="h2 fw-semibold mb-1">Pick your quiz</h1>
      <p className="text-secondary mb-4">
        Questions come from Open Trivia DB. You get 30 seconds for each one.
      </p>

      <div className="card p-4 mb-4">
        <label htmlFor="category" className="form-label fw-semibold">
          Category
        </label>
        <select
          id="category"
          className="form-select mb-4"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          disabled={categoryLoading}
        >
          <option value="">
            {categoryLoading ? "Loading categories..." : "Any Category"}
          </option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        <p className="form-label fw-semibold">Difficulty</p>
        <div className="btn-group w-100 mb-4" role="group" aria-label="Difficulty">
          {["", ...difficulties].map((diff) => (
            <button
              key={diff || "any"}
              type="button"
              className={`btn ${difficulty === diff ? "btn-primary" : "btn-outline-secondary"}`}
              onClick={() => setDifficulty(diff)}
            >
              {diff ? diff.charAt(0).toUpperCase() + diff.slice(1) : "Any"}
            </button>
          ))}
        </div>

        <p className="form-label fw-semibold">How many questions?</p>
        <div className="btn-group" role="group" aria-label="Number of questions">
          {amounts.map((num) => (
            <button
              key={num}
              type="button"
              className={`btn ${amount === num ? "btn-primary" : "btn-outline-secondary"}`}
              onClick={() => setAmount(num)}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      <div className="d-flex justify-content-between align-items-center gap-3">
        <span className="text-secondary">
          {amount} {categoryName} questions, {difficultyName}, about {minutes} min
        </span>
        <button
          className="btn btn-primary btn-lg"
          onClick={handleStart}
          disabled={categoryLoading}
        >
          Start quiz
        </button>
      </div>
    </div>
  );
}

export default QuizSettings;
