"use client";

import React, { useState } from 'react';
import { Check, Copy, Terminal, Eye } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export const CodeBlock = ({ code, showPreview = true }: { code: string; showPreview?: boolean }) => {
  const [copied, setCopied] = useState(false);
  const [isPreview, setIsPreview] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group rounded-[6px] overflow-hidden bg-[#000] border border-[#30363D] my-4">
      <div className="flex items-center justify-between px-4 py-2 bg-[#161B22] border-b border-[#30363D]">
        <div className="flex items-center space-x-3">
          <div className="flex space-x-1.5 mr-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#30363D]"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-[#30363D]"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-[#30363D]"></div>
          </div>
          
          {showPreview && (
            <div className="flex items-center bg-[#0d1117] rounded-[4px] p-0.5 border border-[#30363D]">
              <button
                onClick={() => setIsPreview(false)}
                className={`flex items-center gap-1 px-2 py-0.5 rounded-[3px] text-[11px] font-medium transition-all ${
                  !isPreview 
                    ? 'bg-[#1f6feb] text-white shadow-sm' 
                    : 'text-[#8B949E] hover:text-[#C9D1D9]'
                }`}
              >
                <Terminal size={12} />
                Code
              </button>
              <button
                onClick={() => setIsPreview(true)}
                className={`flex items-center gap-1 px-2 py-0.5 rounded-[3px] text-[11px] font-medium transition-all ${
                  isPreview 
                    ? 'bg-[#1f6feb] text-white shadow-sm' 
                    : 'text-[#8B949E] hover:text-[#C9D1D9]'
                }`}
              >
                <Eye size={12} />
                Aperçu
              </button>
            </div>
          )}
        </div>

        <button 
          onClick={copyToClipboard}
          className="text-[#8B949E] hover:text-[#C9D1D9] transition-colors flex items-center gap-1.5 text-[12px] font-semibold min-w-[70px] justify-end"
        >
          {copied ? <Check size={14} className="text-[#238636]" /> : <Copy size={14} />}
          {copied ? 'Copié' : 'Copier'}
        </button>
      </div>
      
      <div className={`p-4 overflow-x-auto ${isPreview ? 'bg-[#0d1117]' : 'bg-[#000]'}`}>
        {isPreview ? (
          <div className="prose prose-invert prose-sm max-w-none text-[#C9D1D9] prose-headings:text-[#fff] prose-strong:text-[#fff] prose-code:text-[#79C0FF] prose-a:text-[#58A6FF]">
            <ReactMarkdown>{code}</ReactMarkdown>
          </div>
        ) : (
          <pre className="text-[12px] font-mono text-[#79C0FF] whitespace-pre-wrap leading-[1.5]">
            {code}
          </pre>
        )}
      </div>
    </div>
  );
};
