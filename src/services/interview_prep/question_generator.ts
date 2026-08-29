/**
 * Interview Preparation & STAR Answer Builder
 */

export interface InterviewQuestion {
  id: string;
  category: 'behavioral' | 'technical' | 'leadership' | 'system_design';
  question: string;
  starFramework: {
    situationPrompt: string;
    taskPrompt: string;
    actionPrompt: string;
    resultPrompt: string;
  };
  tips: string[];
}

export class InterviewPrepEngine {
  public generateQuestions(skills: string[], jobTitle: string): InterviewQuestion[] {
    return [
      {
        id: 'q_1',
        category: 'behavioral',
        question: `Tell me about a time you had to resolve a high-stakes technical roadblock when building for ${jobTitle}.`,
        starFramework: {
          situationPrompt: 'Describe the project context, scale, and timeline constraint.',
          taskPrompt: 'What was your specific responsibility or objective?',
          actionPrompt: 'What architectural or programmatic steps did you take to address the issue?',
          resultPrompt: 'What was the quantifiable business outcome or uptime improvement?'
        },
        tips: ['Focus on your direct contribution', 'Include metrics (%, $, time saved)']
      },
      {
        id: 'q_2',
        category: 'technical',
        question: `How have you designed and maintained production architectures using ${skills[0] || 'core technologies'}?`,
        starFramework: {
          situationPrompt: 'Describe the system throughput and consistency requirements.',
          taskPrompt: 'What trade-offs were evaluated during technology selection?',
          actionPrompt: 'Explain how you structured the data pipeline and error handling.',
          resultPrompt: 'Highlight latency reductions and scalability benchmarks achieved.'
        },
        tips: ['Explain trade-offs clearly', 'Demonstrate deep understanding of failure modes']
      }
    ];
  }
}
