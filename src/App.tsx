import React, { useState } from 'react';
import { Upload, FileText, Download, CheckCircle, BarChart, FileOutput } from 'lucide-react';

function App() {
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  
  const handleAnalyze = () => {
    setAnalyzing(true);
    // Simulate AI semantic analysis
    setTimeout(() => {
      setScore(85);
      setAnalyzing(false);
    }, 2000);
  };
  
  const handleExportLatex = () => {
    const latex = `\\documentclass{article}\n\\begin{document}\nHello ATS!\n\\end{document}`;
    const blob = new Blob([latex], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'resume.tex';
    a.click();
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8 font-sans text-slate-900">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <header className="flex items-center space-x-3 mb-12">
          <FileText className="w-8 h-8 text-blue-600" />
          <h1 className="text-3xl font-bold tracking-tight">Resume Buddy <span className="text-blue-600 text-lg">ATS Optimizer</span></h1>
        </header>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Input Section */}
          <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h2 className="text-xl font-semibold mb-4 flex items-center"><Upload className="w-5 h-5 mr-2 text-slate-500" /> Upload Assets</h2>
            
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Resume PDF/Docx</label>
              <label className="border-2 border-dashed border-slate-300 rounded-lg p-8 flex flex-col items-center justify-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer block">
                <Upload className="w-8 h-8 text-slate-400 mb-2" />
                <span className="text-sm text-slate-600">Click to upload resume (PDF/Docx)</span>
                <input type="file" accept=".pdf,.docx" className="hidden" onChange={(e) => setFile(e.target.files?.[0] || null)} />
              </label>
              {file && <div className="mt-2 text-sm text-green-600 flex items-center"><CheckCircle className="w-4 h-4 mr-1"/> {file.name} uploaded</div>}
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Target Job Description</label>
              <textarea 
                className="w-full h-32 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Paste the job description here..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
              />
            </div>
            
            <button 
              onClick={handleAnalyze}
              disabled={analyzing || !file || !jobDescription}
              className="mt-6 w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center"
            >
              {analyzing ? 'Analyzing...' : 'Analyze Resume'}
            </button>
          </section>
          
          {/* Output Section */}
          <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col">
            <h2 className="text-xl font-semibold mb-4 flex items-center"><BarChart className="w-5 h-5 mr-2 text-slate-500" /> Analysis Results</h2>
            
            {score ? (
              <div className="flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-8 p-6 bg-blue-50 rounded-lg border border-blue-100">
                  <div>
                    <h3 className="text-lg font-medium text-blue-900">ATS Match Score</h3>
                    <p className="text-sm text-blue-700">Based on semantic keyword matching</p>
                  </div>
                  <div className="text-5xl font-bold text-blue-600">{score}%</div>
                </div>
                
                <div className="space-y-4 flex-1">
                  <h4 className="font-medium text-slate-700">Missing Keywords to Add:</h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">React Query</span>
                    <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">PostgreSQL</span>
                    <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">Docker</span>
                  </div>
                </div>
                
                <div className="mt-8 space-y-3">
                  <button onClick={handleExportLatex} className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center">
                    <FileOutput className="w-5 h-5 mr-2" /> Export Optimized LaTeX
                  </button>
                  <button className="w-full bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold py-3 rounded-lg transition-colors flex items-center justify-center">
                    <Download className="w-5 h-5 mr-2" /> Download PDF
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center text-slate-400 flex-col">
                <BarChart className="w-16 h-16 mb-4 opacity-20" />
                <p>Upload a resume and job description to see analysis.</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export default App;
