/**
 * LaTeX Resume Templates Engine & Generator
 */

export interface ResumeData {
  fullName: string;
  email: string;
  phone: string;
  github?: string;
  linkedin?: string;
  summary: string;
  skills: { category: string; items: string[] }[];
  experience: { role: string; company: string; location: string; period: string; bullets: string[] }[];
  education: { degree: string; institution: string; graduationYear: string }[];
}

export type TemplateStyle = 'jakes' | 'deedy' | 'moderncv' | 'classic';

export class LatexTemplateEngine {
  private escapeLatex(text: string): string {
    return text
      .replace(/\\/g, '\\textbackslash')
      .replace(/&/g, '\\&')
      .replace(/%/g, '\\%')
      .replace(/\$/g, '\\$')
      .replace(/#/g, '\\#')
      .replace(/_/g, '\\_')
      .replace(/\{/g, '\\{')
      .replace(/\}/g, '\\}')
      .replace(/~/g, '\\textasciitilde')
      .replace(/\^/g, '\\textasciicircum');
  }

  public render(data: ResumeData, template: TemplateStyle = 'jakes'): string {
    const escapedName = this.escapeLatex(data.fullName);
    const escapedSummary = this.escapeLatex(data.summary);

    return `\\documentclass[letterpaper,11pt]{article}
\\usepackage{latexsym}
\\usepackage[empty]{fullpage}
\\usepackage{titlesec}
\\usepackage{marvosym}
\\usepackage[usenames,dvipsnames]{color}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}

\\begin{document}

\\begin{center}
    \\textbf{\\Huge \\scshape ${escapedName}} \\\\ \\vspace{1pt}
    \\small ${data.phone} $|$ \\href{mailto:${data.email}}{${data.email}} $|$ 
    \\href{${data.linkedin || ''}}{${data.linkedin || ''}}
\\end{center}

\\section{Summary}
${escapedSummary}

\\section{Technical Skills}
\\begin{itemize}[leftmargin=0.15in, label={}]
    \\small{\\item{
        ${data.skills.map(s => `\\textbf{${this.escapeLatex(s.category)}}: {${s.items.map(i => this.escapeLatex(i)).join(', ')}} \\\\`).join('\n        ')}
    }}
\\end{itemize}

\\end{document}`;
  }
}
