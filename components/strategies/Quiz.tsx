import React, { useState } from 'react';
import { Button } from '../Visuals';
import { Check, X, Trophy } from 'lucide-react';

const questions = [
  {
    id: 1,
    text: "Which strategy risks data loss if the Cache node crashes before syncing?",
    options: ["Cache-Aside", "Write-Through", "Write-Back", "Write-Around"],
    correct: 2
  },
  {
    id: 2,
    text: "In Cache-Aside, who is responsible for fetching data from the DB on a 'Miss'?",
    options: ["The Cache", "The Application", "The Database", "The Load Balancer"],
    correct: 1
  },
  {
    id: 3,
    text: "Which strategy is best for 'Write-Once, Read-Never' data like archival logs?",
    options: ["Write-Through", "Write-Around", "Read-Through", "Cache-Aside"],
    correct: 1
  }
];

export const Quiz = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const handleAnswer = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    
    if (idx === questions[currentQ].correct) {
      setScore(s => s + 1);
    }

    setTimeout(() => {
      if (currentQ < questions.length - 1) {
        setCurrentQ(c => c + 1);
        setSelected(null);
      } else {
        setFinished(true);
      }
    }, 1500);
  };

  const restart = () => {
    setCurrentQ(0);
    setScore(0);
    setFinished(false);
    setSelected(null);
  };

  if (finished) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 animate-in zoom-in duration-500">
        <Trophy size={64} className="text-yellow-400 mb-4" />
        <h2 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h2>
        <p className="text-xl text-slate-400 mb-8">You scored {score} out of {questions.length}</p>
        <Button onClick={restart}>Try Again</Button>
      </div>
    );
  }

  const q = questions[currentQ];

  return (
    <div className="max-w-2xl mx-auto p-4 flex flex-col h-full justify-center">
      <div className="flex justify-between text-sm text-slate-500 mb-8 font-mono uppercase">
        <span>Question {currentQ + 1} / {questions.length}</span>
        <span>Score: {score}</span>
      </div>

      <h3 className="text-xl md:text-2xl font-bold text-white mb-8 text-center">{q.text}</h3>

      <div className="space-y-4">
        {q.options.map((opt, idx) => {
          let stateClass = "bg-slate-800 hover:bg-slate-700 border-slate-700";
          if (selected !== null) {
            if (idx === q.correct) stateClass = "bg-green-900/50 border-green-500 text-green-200";
            else if (idx === selected) stateClass = "bg-red-900/50 border-red-500 text-red-200";
            else stateClass = "bg-slate-900 opacity-50";
          }

          return (
            <button
              key={idx}
              onClick={() => handleAnswer(idx)}
              disabled={selected !== null}
              className={`w-full p-4 rounded-lg border text-left transition-all duration-300 flex justify-between items-center ${stateClass}`}
            >
              <span>{opt}</span>
              {selected !== null && idx === q.correct && <Check size={20} className="text-green-400" />}
              {selected !== null && idx === selected && idx !== q.correct && <X size={20} className="text-red-400" />}
            </button>
          );
        })}
      </div>
    </div>
  );
};
