import { describe, it, expect } from 'vitest';
import { CoverLetterGeneratorEngine } from '../../src/services/cover_letter/cover_letter_generator';

describe('CoverLetterGeneratorEngine', () => {
  it('should generate tailored cover letter with company name and job title', () => {
    const engine = new CoverLetterGeneratorEngine();
    const result = engine.generateCoverLetter({
      resumeText: 'Frontend Developer React TypeScript',
      jobDescription: 'Senior Frontend Engineer React NextJS',
      companyName: 'Tech Innovations Inc',
      jobTitle: 'Senior Frontend Engineer'
    });

    expect(result.recipientTitle).toContain('Tech Innovations Inc');
    expect(result.openingParagraph).toContain('Senior Frontend Engineer');
    expect(result.bodyParagraphs.length).toBeGreaterThan(0);
    expect(result.highlightedSkills.length).toBeGreaterThan(0);
  });
});
