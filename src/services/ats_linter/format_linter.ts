/**
 * ATS Formatting & Parser Compatibility Linter
 */

export interface LintIssue {
  severity: 'error' | 'warning' | 'info';
  category: 'layout' | 'typography' | 'structure' | 'file_format';
  message: string;
  remedy: string;
}

export interface AtsLintReport {
  score: number;
  passedCount: number;
  issues: LintIssue[];
  isAtsCompliant: boolean;
}

export class AtsFormatLinter {
  public lintResumeContent(resumeRawText: string): AtsLintReport {
    const issues: LintIssue[] = [];
    
    // Check for standard section headings
    const lower = resumeRawText.toLowerCase();
    if (!lower.includes('experience') && !lower.includes('work history')) {
      issues.push({
        severity: 'error',
        category: 'structure',
        message: 'Missing standard "Experience" section heading.',
        remedy: 'Use standardized heading "Work Experience" to ensure ATS parser classification.'
      });
    }

    if (!lower.includes('education')) {
      issues.push({
        severity: 'warning',
        category: 'structure',
        message: 'No distinct "Education" section found.',
        remedy: 'Include an "Education" section clearly specifying degree, school, and graduation year.'
      });
    }

    // Check for special characters
    if (/[\u2600-\u26FF\u2700-\u27BF]/.test(resumeRawText)) {
      issues.push({
        severity: 'warning',
        category: 'typography',
        message: 'Decorative icons or non-standard Unicode glyphs detected.',
        remedy: 'Replace graphic icons with plain text or standard bullet points (•).'
      });
    }

    const errorCount = issues.filter(i => i.severity === 'error').length;
    const warnCount = issues.filter(i => i.severity === 'warning').length;
    const score = Math.max(0, 100 - (errorCount * 25) - (warnCount * 10));

    return {
      score,
      passedCount: 15 - issues.length,
      issues,
      isAtsCompliant: errorCount === 0 && score >= 75
    };
  }
}
