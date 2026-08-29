import { describe, it, expect } from 'vitest';
import { InterviewPrepEngine } from '../../src/services/interview_prep/question_generator';

describe('InterviewPrepEngine', () => {
  it('should generate structured STAR interview questions based on skills and role', () => {
    const engine = new InterviewPrepEngine();
    const questions = engine.generateQuestions(['Kubernetes', 'Go'], 'DevOps Engineer');

    expect(questions.length).toBeGreaterThan(0);
    expect(questions[0].starFramework.situationPrompt).toBeDefined();
    expect(questions[0].starFramework.resultPrompt).toBeDefined();
    expect(questions[1].question).toContain('Kubernetes');
  });
});
