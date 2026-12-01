'use client';

import React, { useState } from 'react';

export default function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center justify-center h-11 px-4 rounded-[8px] border border-(--border) bg-(--surface) hover:border-(--accent) text-(--ink) text-[14px] font-medium transition-colors"
    >
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}
