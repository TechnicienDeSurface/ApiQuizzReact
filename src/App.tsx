import React, { useState } from "react";
import Quiz from "./components/Quizz";
import type { Question } from "./types";
import { shuffleArray } from "./utils";
import SetupForm from "./SetupForm";

const App = () => {
  const [status, setStatus] = useState<
    "idle" | "loading" | "playing" | "error" | "finished"
  >("idle");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [score, setScore] = useState(0);

  const startQuiz = async (
    amount: number,
    category: string,
    difficulty: string,
  ) => {
    setStatus("loading");
    try {
      const response = await fetch(
        `https://opentdb.com/api.php?amount=${amount}&category=${category}&difficulty=${difficulty}&type=multiple`,
      );
      const data = await response.json();

      if (data.results.length === 0) console.log("Aucune question trouvée - Erreur au niveau de l'API");

      const formattedQuestions = data.results.map((q: any) => ({
        ...q,
        all_answers: shuffleArray([...q.incorrect_answers, q.correct_answer]),
      }));

      setQuestions(formattedQuestions);
      setStatus("playing");
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <main className="app">
      {status === "idle" && (
        <div className="start-screen">
          <h1>Quiz React POC</h1>
          <SetupForm onStart={startQuiz} />
        </div>
      )}

      {status === "loading" && <p>Chargement des questions...</p>}

      {status === "error" && (
        <p>
          Erreur lors de la récupération des questions - Erreur au niveau de l'API.{" "}
          <button onClick={() => setStatus("idle")}>Réessayer</button>
        </p>
      )}

      {status === "playing" && (
        <Quiz
          questions={questions}
          onFinish={(finalScore) => {
            setScore(finalScore);
            setStatus("finished");
          }}
        />
      )}

      {status === "finished" && (
        <div className="end-screen">
          <h2>Quiz Terminé !</h2>
          <p>
            Votre score : {score} / {questions.length}
          </p>
          <button onClick={() => setStatus("idle")}>Rejouer</button>
        </div>
      )}
    </main>
  );
};

export default App;
