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

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function Assessment() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [skipped, setSkipped] = useState(0);

  const startQuiz = () => {
    setQuestions(shuffle(questionBank).slice(0, 10));
    setAnswers({});
    setSubmitted(false);
    setScore(0);
    setSkipped(0);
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
  };

  return (
    <div className="quiz-wrapper">
      <div className="quiz-box">
        <h1>SolarLearn Assessment</h1>
        <p className="subtitle">Solar System Quiz</p>

        <button className="start-btn" onClick={startQuiz}>
          {questions.length ? "🔄 Restart Quiz" : "▶ Start Quiz"}
        </button>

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
                    className={`
                      ${isCorrect ? "correct" : ""}
                      ${isWrong ? "wrong" : ""}
                      ${isSkipped ? "skipped" : ""}
                    `}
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
            <button className="submit-btn">Submit Quiz</button>
          )}

          {submitted && (
            <p className="result">
              🟢 Correct: {score} | 🟡 Skipped: {skipped} | 🔴 Wrong: {questions.length - score - skipped}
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