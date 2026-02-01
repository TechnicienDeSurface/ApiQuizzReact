import React, { useState, useEffect } from 'react';
import { type Question } from './../types';
import { decodeHTML } from '../utils';

interface QuizProps {
  questions: Question[];
  onFinish: (score: number) => void;
}

const Quiz: React.FC<QuizProps> = ({ questions, onFinish }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);

  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    if (timeLeft === 0) {
      handleNextQuestion(false);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, currentIndex]);

  const handleNextQuestion = (isCorrect: boolean) => {
    const finalScore = isCorrect ? score + 1 : score;
    
    if (isCorrect) setScore(finalScore);
    
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
      setTimeLeft(15);
    } else {
      onFinish(finalScore);
    }
  };

  return (
    <div className="quiz-container">
      <div className="header">
        <span>Question {currentIndex + 1} / {questions.length}</span>
        <span style={{ color: timeLeft < 5 ? 'red' : 'black' }}>
          Temps : {timeLeft}s
        </span>
      </div>

      <h2>{decodeHTML(currentQuestion.question)}</h2>

      <div className="answers-grid">
        {currentQuestion.all_answers.map((answer, index) => (
          <button 
            key={index}
            onClick={() => handleNextQuestion(answer === currentQuestion.correct_answer)}
          >
            {decodeHTML(answer)}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Quiz;