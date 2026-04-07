import { useState, useEffect } from "react";
import "../styles/assessment.css";

const questionBank = [
  { q: "Center of Solar System?", options: ["Sun", "Earth", "Mars", "Venus"], answer: "Sun" },
  { q: "Closest planet to Sun?", options: ["Mercury", "Venus", "Earth", "Mars"], answer: "Mercury" },
  { q: "Red Planet?", options: ["Mars", "Jupiter", "Saturn", "Venus"], answer: "Mars" },
  { q: "Largest planet?", options: ["Jupiter", "Saturn", "Earth", "Mars"], answer: "Jupiter" },
  { q: "Planet with rings?", options: ["Saturn", "Earth", "Mars", "Mercury"], answer: "Saturn" },
  { q: "Planet rotating sideways?", options: ["Uranus", "Earth", "Mars", "Venus"], answer: "Uranus" },
  { q: "Farthest planet?", options: ["Neptune", "Saturn", "Uranus", "Earth"], answer: "Neptune" },
  { q: "Earth moon count?", options: ["1", "2", "3", "4"], answer: "1" },
  { q: "Asteroid belt location?", options: ["Mars & Jupiter", "Earth & Mars", "Venus & Earth", "Jupiter & Saturn"], answer: "Mars & Jupiter" },
  { q: "Star of Solar System?", options: ["Sun", "Moon", "Earth", "Mars"], answer: "Sun" },
];

/* ---------- COOKIE HELPERS ---------- */
function setCookie(name, value, days = 30) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(JSON.stringify(value))}; expires=${expires}; path=/`;
}

function getCookie(name) {
  const match = document.cookie.split("; ").find((row) => row.startsWith(name + "="));
  if (!match) return null;
  try {
    return JSON.parse(decodeURIComponent(match.split("=")[1]));
  } catch {
    return null;
  }
}

function deleteCookie(name) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;
}

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function formatDate(date) {
  return new Date(date).toLocaleString();
}

function Assessment() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [skipped, setSkipped] = useState(0);

  const [lastScore, setLastScore] = useState(null);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  /* LOAD COOKIES */
  useEffect(() => {
    const last = getCookie("quiz_last");
    const hist = getCookie("quiz_history");

    if (last) setLastScore(last);
    if (hist) setHistory(hist);
  }, []);

  const startQuiz = () => {
    setQuestions(shuffle(questionBank).slice(0, 10));
    setAnswers({});
    setSubmitted(false);
    setScore(0);
    setSkipped(0);
    setShowHistory(false);
  };

  const handleSelect = (qIndex, option) => {
    if (submitted) return;
    setAnswers({ ...answers, [qIndex]: option });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newScore = 0;
    let skipCount = 0;

    questions.forEach((q, i) => {
      if (!answers[i]) skipCount++;
      else if (answers[i] === q.answer) newScore++;
    });

    setScore(newScore);
    setSkipped(skipCount);
    setSubmitted(true);

    const entry = {
      score: newScore,
      skipped: skipCount,
      total: questions.length,
      date: new Date().toISOString(),
    };

    /* SAVE COOKIES */
    setCookie("quiz_last", entry);
    setLastScore(entry);

    const prevHistory = getCookie("quiz_history") || [];
    const updatedHistory = [entry, ...prevHistory].slice(0, 10);

    setCookie("quiz_history", updatedHistory);
    setHistory(updatedHistory);
  };

  const clearHistory = () => {
    deleteCookie("quiz_last");
    deleteCookie("quiz_history");
    setLastScore(null);
    setHistory([]);
  };

  return (
    <div className="quiz-wrapper">
      <div className="quiz-box">
        <h1>SolarLearn Assessment</h1>

        {/* LAST SCORE */}
        {lastScore && !submitted && questions.length === 0 && (
          <div className="last-score">
            🕐 Last Score: {lastScore.score}/{lastScore.total} ({formatDate(lastScore.date)})
          </div>
        )}

        <button className="start-btn" onClick={startQuiz}>
          {questions.length ? "🔄 Restart Quiz" : "▶ Start Quiz"}
        </button>

        {/* HISTORY BUTTON */}
        {history.length > 0 && (
          <button className="history-btn" onClick={() => setShowHistory(!showHistory)}>
            📊 History ({history.length})
          </button>
        )}

        {/* HISTORY PANEL */}
        {showHistory && (
          <div className="history-panel">
            {history.map((h, i) => (
              <div key={i}>
                #{i + 1} → {h.score}/{h.total} | Skipped: {h.skipped} | {formatDate(h.date)}
              </div>
            ))}
            <button onClick={clearHistory}>Clear</button>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {questions.map((q, i) => (
            <div key={i} className="question">
              <p>{i + 1}. {q.q}</p>

              {q.options.map((opt, idx) => {
                const isCorrect = submitted && opt === q.answer;
                const isWrong = submitted && answers[i] === opt && opt !== q.answer;
                const isSkipped = submitted && !answers[i];

                return (
                  <label
                    key={idx}
                    className={`${isCorrect ? "correct" : ""} ${isWrong ? "wrong" : ""} ${isSkipped ? "skipped" : ""}`}
                  >
                    <input
                      type="radio"
                      name={`q${i}`}
                      checked={answers[i] === opt}
                      onChange={() => handleSelect(i, opt)}
                      disabled={submitted}
                    />
                    {opt}
                  </label>
                );
              })}
            </div>
          ))}

          {questions.length > 0 && !submitted && (
            <button className="submit-btn">Submit Quiz</button>
          )}

          {submitted && (
            <p className="result">
              🟢 {score} | 🟡 {skipped} | 🔴 {questions.length - score - skipped}
              <br />
              🎯 Score: {score}/{questions.length}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default Assessment;