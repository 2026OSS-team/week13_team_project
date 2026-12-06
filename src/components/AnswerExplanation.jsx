import React, { useState, useEffect } from "react";
import "./AnswerExplanation.css";

const shouldSkip = (answer) =>
  !answer || !isNaN(answer) || ["True", "False"].includes(answer);

function AnswerExplanation({ answer }) {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (shouldSkip(answer)) return;

    const fetchSummary = async () => {
      setLoading(true);
      try {
        const title = encodeURIComponent(answer.split(" ").join("_"));
        const response = await fetch(
          `https://en.wikipedia.org/api/rest_v1/page/summary/${title}`,
        );
        if (!response.ok) {
          throw new Error("Not found");
        }
        const data = await response.json();
        if (data.type === "disambiguation" || !data.extract) {
          throw new Error("No summary");
        }
        setSummary(data);
      } catch (err) {
        setSummary(null);
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, [answer]);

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
