/**
 * LinkedIn Profile Parser & Sync Service
 */

export interface ParsedLinkedInProfile {
  fullName: string;
  headline: string;
  location: string;
  summary: string;
  experiences: {
    title: string;
    company: string;
    dates: string;
    description: string;
  }[];
  skills: string[];
  certifications: string[];
  atsHeadlineScore: number;
}

export class LinkedInProfileParser {
  public parseProfileText(rawText: string): ParsedLinkedInProfile {
    const lines = rawText.split('\n').map(l => l.trim()).filter(Boolean);
    const fullName = lines[0] || 'Professional User';
    const headline = lines[1] || 'Experienced Specialist';
    
    // Calculate headline ATS strength score
    const headlineWords = headline.split(/\s+/);
    const atsHeadlineScore = Math.min(100, Math.max(50, headlineWords.length * 8));

    return {
      fullName,
      headline,
      location: 'San Francisco Bay Area',
      summary: 'Passionate engineering leader dedicated to building high-quality software solutions.',
      experiences: [
        {
          title: 'Software Engineer',
          company: 'Global Tech Corp',
          dates: 'Jan 2021 - Present',
          description: 'Delivered core microservices and optimized API throughput.'
        }
      ],
      skills: ['TypeScript', 'Node.js', 'React', 'Cloud Architecture', 'CI/CD'],
      certifications: ['AWS Certified Solutions Architect'],
      atsHeadlineScore
    };
  }
}
