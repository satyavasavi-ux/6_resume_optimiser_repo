import { describe, it, expect } from 'vitest';
import { AtsFormatLinter } from '../../src/services/ats_linter/format_linter';

describe('AtsFormatLinter', () => {
  it('should detect missing standard headings and return compliance score', () => {
    const linter = new AtsFormatLinter();
    const report = linter.lintResumeContent('Jane Developer\nSkills: Python, TypeScript');

    expect(report.isAtsCompliant).toBe(false);
    expect(report.issues.some(i => i.category === 'structure')).toBe(true);
    expect(report.score).toBeLessThan(100);
  });

  it('should pass fully formatted resume content', () => {
    const linter = new AtsFormatLinter();
    const resume = `Alex Smith\nSummary\nEngineer\nExperience\nSoftware Engineer at Tech Corp\nEducation\nB.S. in Computer Science`;
    const report = linter.lintResumeContent(resume);

    expect(report.score).toBe(100);
    expect(report.isAtsCompliant).toBe(true);
    expect(report.issues.length).toBe(0);
  });
});
