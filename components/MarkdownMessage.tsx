
import React, { useMemo } from 'react';
import { marked } from 'marked';

interface MarkdownMessageProps {
  content: string;
}

const MarkdownMessage: React.FC<MarkdownMessageProps> = ({ content }) => {
  const html = useMemo(() => {
    // Basic sanitization or marked config could go here
    return marked.parse(content);
  }, [content]);

  return (
    <div 
      className="markdown-content text-[15px] leading-relaxed"
      dangerouslySetInnerHTML={{ __html: html }} 
    />
  );
};

export default MarkdownMessage;
