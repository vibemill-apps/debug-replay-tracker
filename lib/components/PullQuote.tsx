import React from 'react';
import { PullQuote as PullQuoteType } from '../types';

interface Props {
  quote: PullQuoteType;
}

export default function PullQuote({ quote }: Props) {
  return (
    <div className="relative my-10 py-6 pl-8 border-l-4 border-amber-400 bg-amber-50/40 rounded-r-lg">
      <svg
        className="absolute top-2 left-2 w-6 h-6 text-amber-300/60"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
      </svg>
      <blockquote className="text-xl md:text-2xl font-serif text-gray-800 leading-relaxed italic pl-6">
        {quote.text}
      </blockquote>
      <footer className="mt-3 pl-6 text-sm text-gray-500 font-sans not-italic">
        — {quote.attribution}
      </footer>
    </div>
  );
}
