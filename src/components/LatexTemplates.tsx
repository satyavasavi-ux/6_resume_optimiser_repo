import React, { useState } from 'react';
import { LatexTemplateEngine, TemplateStyle } from '../services/latex_templates/latex_engine';

export const LatexTemplateSelector: React.FC = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateStyle>('jakes');
  const [latexCode, setLatexCode] = useState('');

  const handleGenerate = () => {
    const engine = new LatexTemplateEngine();
    const code = engine.render({
      fullName: 'Alex Morgan',
      email: 'alex.morgan@example.com',
      phone: '+1 555-0199',
      summary: 'Experienced Full Stack Engineer with expertise in cloud native architectures.',
      skills: [
        { category: 'Languages', items: ['TypeScript', 'Python', 'Go', 'SQL'] },
        { category: 'Frameworks', items: ['React', 'Next.js', 'FastAPI', 'Node.js'] }
      ],
      experience: [
        {
          role: 'Senior Software Engineer',
          company: 'Acme Cloud',
          location: 'San Francisco, CA',
          period: '2022 - Present',
          bullets: ['Architected microservices handling 10M+ daily events.']
        }
      ],
      education: [
        { degree: 'B.S. Computer Science', institution: 'University of Technology', graduationYear: '2020' }
      ]
    }, selectedTemplate);
    setLatexCode(code);
  };

  return (
    <div className="p-6 bg-white dark:bg-zinc-900 rounded-xl shadow-lg border border-zinc-200 dark:border-zinc-800">
      <h2 className="text-xl font-bold mb-4">LaTeX Resume Templates</h2>
      <div className="flex gap-4 mb-4">
        {(['jakes', 'deedy', 'moderncv', 'classic'] as TemplateStyle[]).map((tmpl) => (
          <button
            key={tmpl}
            onClick={() => setSelectedTemplate(tmpl)}
            className={`px-3 py-1.5 rounded-md text-sm font-medium capitalize ${
              selectedTemplate === tmpl ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800'
            }`}
          >
            {tmpl}
          </button>
        ))}
      </div>
      <button
        onClick={handleGenerate}
        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md text-sm font-medium"
      >
        Generate LaTeX Source
      </button>
      {latexCode && (
        <pre className="mt-4 p-4 bg-zinc-950 text-emerald-400 rounded-lg overflow-x-auto text-xs font-mono">
          {latexCode}
        </pre>
      )}
    </div>
  );
};
