import React, { useState } from 'react';
import { CoverLetterGeneratorEngine } from '../services/cover_letter/cover_letter_generator';

export const CoverLetterGenerator: React.FC = () => {
  const [company, setCompany] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [generatedLetter, setGeneratedLetter] = useState<string | null>(null);

  const handleGenerate = () => {
    const engine = new CoverLetterGeneratorEngine();
    const result = engine.generateCoverLetter({
      resumeText: 'Sample Experience',
      jobDescription: 'Software Engineer',
      companyName: company || 'Target Company',
      jobTitle: jobTitle || 'Senior Software Engineer'
    });
    setGeneratedLetter(`${result.openingParagraph}\n\n${result.bodyParagraphs.join('\n\n')}\n\n${result.closingParagraph}`);
  };

  return (
    <div className="p-6 bg-white dark:bg-zinc-900 rounded-xl shadow-lg border border-zinc-200 dark:border-zinc-800">
      <h2 className="text-xl font-bold mb-4">AI Cover Letter Generator</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Company Name</label>
          <input
            type="text"
            className="w-full p-2 border rounded-md"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="e.g. Acme Corp"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Job Title</label>
          <input
            type="text"
            className="w-full p-2 border rounded-md"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            placeholder="e.g. Lead Backend Engineer"
          />
        </div>
        <button
          onClick={handleGenerate}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium"
        >
          Generate Tailored Letter
        </button>
        {generatedLetter && (
          <div className="mt-4 p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg whitespace-pre-wrap text-sm">
            {generatedLetter}
          </div>
        )}
      </div>
    </div>
  );
};
