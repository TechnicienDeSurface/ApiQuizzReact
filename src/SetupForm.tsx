import React, { useState } from 'react';

interface SetupFormProps {
  onStart: (amount: number, category: string, difficulty: string) => void;
}

const SetupForm: React.FC<SetupFormProps> = ({ onStart }) => {
  const [amount, setAmount] = useState(10);
  const [category, setCategory] = useState('9');
  const [difficulty, setDifficulty] = useState('medium');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStart(amount, category, difficulty);
  };

  return (
    <form onSubmit={handleSubmit} className="setup-form">
      <h2>Paramètres du Quiz</h2>

      <label>Nombre de questions :</label>
      <input 
        type="number" 
        value={amount} 
        min={1} max={50} 
        onChange={(e) => setAmount(Number(e.target.value))} 
      />

      <label>Catégorie :</label>
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="9">Culture Générale</option>
        <option value="21">Sports</option>
        <option value="22">Géographie</option>
        <option value="23">Histoire</option>
        <option value="18">Informatique</option>
      </select>

      <label>Difficulté :</label>
      <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
        <option value="easy">Facile</option>
        <option value="medium">Moyen</option>
        <option value="hard">Difficile</option>
      </select>

      <button type="submit">Commencer le quiz</button>
    </form>
  );
};

export default SetupForm;