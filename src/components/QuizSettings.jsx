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

  return (
    <div className="quiz-settings">
      <h2>Quiz Settings</h2>

      <select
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

      <select
        value={difficulty}
        onChange={(e) => setDifficulty(e.target.value)}
      >
        <option value="">Any Difficulty</option>
        {difficulties.map((diff) => (
          <option key={diff} value={diff}>
            {diff.charAt(0).toUpperCase() + diff.slice(1)}
          </option>
        ))}
      </select>

      <select
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
      >
        {amounts.map((num) => (
          <option key={num} value={num}>
            {num} Questions
          </option>
        ))}
      </select>

      <button onClick={handleStart} disabled={categoryLoading}>
        Start Quiz
      </button>
    </div>
  );
}

export default QuizSettings;
