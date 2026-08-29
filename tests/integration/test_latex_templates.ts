import { describe, it, expect } from 'vitest';
import { LatexTemplateEngine } from '../../src/services/latex_templates/latex_engine';

describe('LatexTemplateEngine', () => {
  it('should render valid LaTeX document structure and escape reserved characters', () => {
    const engine = new LatexTemplateEngine();
    const output = engine.render({
      fullName: 'Jane & Doe',
      email: 'jane@example.com',
      phone: '123-456-7890',
      summary: 'Proficient in C++ & 100% test coverage',
      skills: [{ category: 'Languages', items: ['C++', 'Python & Django'] }],
      experience: [],
      education: []
    }, 'jakes');

    expect(output).toContain('\\begin{document}');
    expect(output).toContain('\\end{document}');
    expect(output).toContain('Jane \\& Doe');
    expect(output).toContain('100\\%');
  });
});
