'use client';

import React from 'react';

const ScrambleText = ({
  text,
  delay = 1,
  color = '#94a3b8',
  className = '',
}: {
  text: string;
  delay?: number;
  color?: string;
  className?: string;
}) => {
  const chars = text.split('');

  return (
    <p
      id="ScrambleText"
      data-type-widget="ScrambleText"
      className={`uppercase font-semibold tracking-[0.2em] inline-block ${className}`}
      aria-label={text}
      style={{ color }}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex">
        {chars.map((char, i) => (
          <span
            key={i}
            className="inline-block opacity-0"
            style={{
              animation: 'fadeUpLetter 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards',
              animationDelay: `${delay + i * 0.05}s`,
              whiteSpace: char === ' ' ? 'pre' : 'normal',
            }}
          >
            {char}
          </span>
        ))}
      </span>
      <style>{`
        @keyframes fadeUpLetter {
          0% {
            opacity: 0;
            transform: translateY(15px);
            filter: blur(4px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0px);
          }
        }
      `}</style>
    </p>
  );
};

export default ScrambleText;
