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
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(name + "="));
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

/* ---------- HELPERS ---------- */
function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function formatDate(isoString) {
  if (!isoString) return "";
  const d = new Date(isoString);
  return d.toLocaleString();
}

/* ---------- COMPONENT ---------- */
function Assessment() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  // Cookie-backed state
  const [lastScore, setLastScore] = useState(null);       // { score, total, date }
  const [history, setHistory] = useState([]);             // [{ score, total, date }, ...]
  const [showHistory, setShowHistory] = useState(false);

  /* --- Load cookies on mount --- */
  useEffect(() => {
    const savedLast = getCookie("quiz_last_score");
    if (savedLast) setLastScore(savedLast);

    const savedHistory = getCookie("quiz_history");
    if (savedHistory) setHistory(savedHistory);
  }, []);

  /* ---------- QUIZ ACTIONS ---------- */
  const startQuiz = () => {
    setQuestions(shuffle(questionBank).slice(0, 10));
    setAnswers({});
    setSubmitted(false);
    setScore(0);
    setShowHistory(false);
  };

  const handleSelect = (qIndex, option) => {
    if (submitted) return;
    setAnswers({ ...answers, [qIndex]: option });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newScore = 0;
    questions.forEach((q, i) => {
      if (answers[i] === q.answer) newScore++;
    });

    setScore(newScore);
    setSubmitted(true);

    // Save to cookies
    const entry = {
      score: newScore,
      total: questions.length,
      date: new Date().toISOString(),
    };

    setCookie("quiz_last_score", entry, 30);
    setLastScore(entry);

    const prevHistory = getCookie("quiz_history") || [];
    const updatedHistory = [entry, ...prevHistory].slice(0, 10); // keep last 10
    setCookie("quiz_history", updatedHistory, 30);
    setHistory(updatedHistory);
  };

  const clearHistory = () => {
    deleteCookie("quiz_last_score");
    deleteCookie("quiz_history");
    setLastScore(null);
    setHistory([]);
    setShowHistory(false);
  };

  /* ---------- RENDER ---------- */
  return (
    <div className="quiz-wrapper">
      <div className="quiz-box">
        <h1>SolarLearn Assessment</h1>
        <p className="subtitle">Solar System &amp; Eclipse Quiz</p>

        {/* --- Last Score Banner --- */}
        {lastScore && !submitted && questions.length === 0 && (
          <div className="last-score-banner">
            🕐 Last attempt: <strong>{lastScore.score}/{lastScore.total}</strong> &nbsp;|&nbsp; {formatDate(lastScore.date)}
          </div>
        )}

        {/* --- Start + History buttons --- */}
        <div className="quiz-btn-row">
          <button className="start-btn" onClick={startQuiz}>
            {questions.length > 0 ? "🔄 Restart Quiz" : "▶ Start Quiz"}
          </button>

          {history.length > 0 && (
            <button
              className="history-btn"
              onClick={() => setShowHistory((prev) => !prev)}
            >
              {showHistory ? "Hide History" : `📋 History (${history.length})`}
            </button>
          )}
        </div>

        {/* --- History Panel --- */}
        {showHistory && (
          <div className="history-panel">
            <h3>📊 Past Attempts</h3>
            <table className="history-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Score</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {history.map((h, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>
                      <span className={h.score >= 7 ? "score-good" : h.score >= 5 ? "score-ok" : "score-bad"}>
                        {h.score}/{h.total}
                      </span>
                    </td>
                    <td>{formatDate(h.date)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button className="clear-btn" onClick={clearHistory}>
              🗑 Clear History
            </button>
          </div>
        )}

        {/* --- Quiz Form --- */}
        <form onSubmit={handleSubmit}>
          {questions.map((q, i) => (
            <div key={i} className="question">
              <p>{i + 1}. {q.q}</p>

              {q.options.map((opt, idx) => {
                const isCorrect = submitted && opt === q.answer;
                const isWrong = submitted && answers[i] === opt && opt !== q.answer;

                return (
                  <label
                    key={idx}
                    className={`${isCorrect ? "correct" : ""} ${isWrong ? "wrong" : ""}`}
                  >
                    <input
                      type="radio"
                      name={`q${i}`}
                      value={opt}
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
            <button type="submit" className="submit-btn">
              Submit Quiz
            </button>
          )}

          {submitted && (
            <p className="result">
              {score >= 8 ? "🏆" : score >= 5 ? "👍" : "📚"} You scored{" "}
              <strong>{score}</strong> out of {questions.length}
              {score >= 8 && " — Excellent!"}
              {score >= 5 && score < 8 && " — Good job!"}
              {score < 5 && " — Keep practising!"}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default Assessment;
