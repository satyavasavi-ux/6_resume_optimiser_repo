import React, { useState } from 'react';
import { AtsFormatLinter, AtsLintReport } from '../services/ats_linter/format_linter';

export const AtsFormatLinterView: React.FC = () => {
  const [text, setText] = useState('');
  const [report, setReport] = useState<AtsLintReport | null>(null);

  const handleAudit = () => {
    const linter = new AtsFormatLinter();
    const res = linter.lintResumeContent(text || 'John Doe\nSummary\nDeveloper\nSkills: React');
    setReport(res);
  };

  return (
    <div className="p-6 bg-white dark:bg-zinc-900 rounded-xl shadow-lg border border-zinc-200 dark:border-zinc-800">
      <h2 className="text-xl font-bold mb-4">ATS Compatibility Linter</h2>
      <textarea
        className="w-full h-32 p-3 text-sm border rounded-lg mb-4 bg-zinc-50 dark:bg-zinc-800"
        placeholder="Paste resume text to check for ATS parsing errors..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        onClick={handleAudit}
        className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-md text-sm font-medium"
      >
        Run ATS Format Audit
      </button>

      {report && (
        <div className="mt-6 space-y-3">
          <div className="flex items-center justify-between p-4 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
            <span className="font-semibold">Compatibility Score</span>
            <span className="text-2xl font-bold text-purple-600">{report.score}/100</span>
          </div>
          {report.issues.map((issue, idx) => (
            <div key={idx} className="p-3 border-l-4 border-amber-500 bg-amber-50 dark:bg-amber-950/20 text-xs rounded-r">
              <p className="font-semibold text-amber-900 dark:text-amber-300">{issue.message}</p>
              <p className="text-amber-700 dark:text-amber-400 mt-1">{issue.remedy}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
