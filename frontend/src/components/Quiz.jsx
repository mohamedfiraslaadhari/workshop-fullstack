import React, { useState } from 'react';
import { quizQuestions } from '../data/quizQuestions';

export const Quiz = () => {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  // onChange : on enregistre le choix de l'utilisateur
  const handleChange = (questionId, optionIndex) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  // onSubmit : on calcule le score
  const handleSubmit = (event) => {
    event.preventDefault();
    const total = quizQuestions.filter(
      (q) => answers[q.id] === q.correct
    ).length;
    setScore(total);
  };

  return (
    <section>
      <h2>Quiz de validation</h2>
      <form onSubmit={handleSubmit}>
        {quizQuestions.map((q) => (
          <fieldset key={q.id} style={{ marginBottom: 12 }}>
            <legend>{q.question}</legend>
            {q.options.map((option, index) => (
              <div key={option}>
                <label>
                  <input
                    type="radio"
                    name={`question-${q.id}`}
                    value={index}
                    checked={answers[q.id] === index}
                    onChange={() => handleChange(q.id, index)}
                  />
                  {option}
                </label>
              </div>
            ))}
            {score !== null && (
              <p style={{ color: answers[q.id] === q.correct ? 'green' : 'red' }}>
                {answers[q.id] === q.correct ? 'Correct. ' : 'Incorrect. '}
                {q.explication}
              </p>
            )}
          </fieldset>
        ))}
        <button type="submit">Valider mes réponses</button>
      </form>

      {score !== null && (
        <p role="status">
          Score : {score} / {quizQuestions.length}
        </p>
      )}
    </section>
  );
};