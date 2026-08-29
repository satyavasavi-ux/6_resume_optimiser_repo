import React, { useState } from 'react';
import { LinkedInProfileParser, ParsedLinkedInProfile } from '../services/linkedin_sync/linkedin_parser';

export const LinkedInSyncModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [profileText, setProfileText] = useState('');
  const [parsed, setParsed] = useState<ParsedLinkedInProfile | null>(null);

  const handleSync = () => {
    const parser = new LinkedInProfileParser();
    const result = parser.parseProfileText(profileText);
    setParsed(result);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-zinc-900 max-w-lg w-full p-6 rounded-2xl shadow-2xl border border-zinc-200 dark:border-zinc-800">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold">Import from LinkedIn</h3>
          <button onClick={onClose} className="text-zinc-500 hover:text-zinc-700">✕</button>
        </div>
        <textarea
          className="w-full h-32 p-3 text-sm border rounded-lg mb-4 bg-zinc-50 dark:bg-zinc-800"
          placeholder="Paste copied text from your LinkedIn profile PDF export..."
          value={profileText}
          onChange={(e) => setProfileText(e.target.value)}
        />
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 border rounded-md text-sm">Cancel</button>
          <button onClick={handleSync} className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium">
            Parse Profile
          </button>
        </div>
        {parsed && (
          <div className="mt-4 p-3 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 rounded-lg text-sm">
            <p className="font-semibold text-emerald-800 dark:text-emerald-300">Imported: {parsed.fullName}</p>
            <p className="text-xs text-emerald-600">Headline ATS Score: {parsed.atsHeadlineScore}/100</p>
          </div>
        )}
      </div>
    </div>
  );
};
