import { describe, it, expect } from 'vitest';
import { LinkedInProfileParser } from '../../src/services/linkedin_sync/linkedin_parser';

describe('LinkedInProfileParser', () => {
  it('should parse LinkedIn profile text and compute headline strength score', () => {
    const parser = new LinkedInProfileParser();
    const raw = `Sarah Connor\nPrincipal Cloud Architect | Kubernetes | AWS Specialist`;
    const profile = parser.parseProfileText(raw);

    expect(profile.fullName).toBe('Sarah Connor');
    expect(profile.headline).toContain('Principal Cloud Architect');
    expect(profile.atsHeadlineScore).toBeGreaterThanOrEqual(50);
    expect(profile.skills).toContain('Cloud Architecture');
  });
});
