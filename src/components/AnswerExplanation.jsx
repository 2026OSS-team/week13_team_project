import React, { useState, useEffect } from "react";
import "./AnswerExplanation.css";

const shouldSkip = (answer) =>
  !answer || !isNaN(answer) || ["True", "False"].includes(answer);

const getSummary = async (title) => {
  const path = encodeURIComponent(title.split(" ").join("_"));
  const response = await fetch(
    `https://en.wikipedia.org/api/rest_v1/page/summary/${path}`,
  );
  if (!response.ok) return null;
  const data = await response.json();
  if (data.type === "disambiguation" || !data.extract) return null;
  return data;
};

const searchTitle = async (answer, query) => {
  const response = await fetch(
    `https://en.wikipedia.org/w/rest.php/v1/search/page?q=${encodeURIComponent(query)}&limit=5`,
  );
  if (!response.ok) return null;
  const data = await response.json();
  if (data.pages.length === 0) return null;
  const match = data.pages.find((page) =>
    page.title.toLowerCase().includes(answer.toLowerCase()),
  );
  return match ? match.title : data.pages[0].title;
};

function AnswerExplanation({ answer, question }) {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (shouldSkip(answer)) return;

    const fetchSummary = async () => {
      setLoading(true);
      try {
        let data = await getSummary(answer);
        if (!data) {
          const title = await searchTitle(answer, `${answer} ${question}`);
          if (title) {
            data = await getSummary(title);
          }
        }
        setSummary(data);
      } catch (err) {
        setSummary(null);
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, [answer, question]);

  if (shouldSkip(answer)) return null;
  if (loading)
    return <p className="explanation-loading">Loading explanation...</p>;
  if (!summary) return null;

  return (
    <div className="answer-explanation">
      <h3>Learn more</h3>
      <div className="explanation-body">
        {summary.thumbnail && (
          <img src={summary.thumbnail.source} alt={summary.title} />
        )}
        <div>
          <strong>{summary.title}</strong>
          <p>{summary.extract}</p>
          <a
            href={summary.content_urls.desktop.page}
            target="_blank"
            rel="noreferrer"
          >
            Read on Wikipedia
          </a>
        </div>
      </div>
    </div>
  );
}

export default AnswerExplanation;
