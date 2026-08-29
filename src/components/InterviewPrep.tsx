import React, { useState } from 'react';
import { InterviewPrepEngine, InterviewQuestion } from '../services/interview_prep/question_generator';

export const InterviewPrepPanel: React.FC = () => {
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);

  const handleGenerate = () => {
    const engine = new InterviewPrepEngine();
    const list = engine.generateQuestions(['React', 'TypeScript', 'PostgreSQL'], 'Senior Fullstack Engineer');
    setQuestions(list);
  };

  return (
    <div className="p-6 bg-white dark:bg-zinc-900 rounded-xl shadow-lg border border-zinc-200 dark:border-zinc-800">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold">STAR Interview Preparation</h2>
          <p className="text-sm text-zinc-500">Custom questions built from your resume & target role</p>
        </div>
        <button
          onClick={handleGenerate}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md text-sm font-medium"
        >
          Generate Questions
        </button>
      </div>
      <div className="space-y-4">
        {questions.map((q) => (
          <div key={q.id} className="p-4 border rounded-lg bg-zinc-50 dark:bg-zinc-800/50">
            <span className="text-xs uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400">
              {q.category}
            </span>
            <h4 className="text-base font-semibold mt-2 mb-3">{q.question}</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
              <div className="p-2 bg-white dark:bg-zinc-900 rounded border">
                <strong>Situation:</strong> {q.starFramework.situationPrompt}
              </div>
              <div className="p-2 bg-white dark:bg-zinc-900 rounded border">
                <strong>Action:</strong> {q.starFramework.actionPrompt}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
