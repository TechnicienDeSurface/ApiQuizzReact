export interface Question {
  category: string;
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
  all_answers: string[];
}