'use client';

import React, { useState } from 'react';
import {
  headline,
  subhead,
  byline,
  publicationDate,
  statBlocks,
  pullQuotes,
  sessions,
  articleSections
} from '../lib/data';
import InlineStatPanel from '../lib/components/InlineStatPanel';
import PullQuote from '../lib/components/PullQuote';
import TimelineReplay from '../lib/components/TimelineReplay';
import ShareButton from '../lib/components/ShareButton';

export default function HomePage() {
  // Auto-select the first session on page load for immediate wow moment
  const [selectedSessionId, setSelectedSessionId] = useState<string>(sessions[0].id);

  const selectedSession = sessions.find(s => s.id === selectedSessionId);

  return (
    <main className="min-h-screen bg-white">
      <article className="max-w-[700px] mx-auto px-5 py-12 md:py-16">
        {/* Header */}
        <header className="mb-10">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-tight tracking-tight">
            {headline}
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mt-4 leading-relaxed font-sans">
            {subhead}
          </p>
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
            <div className="text-sm text-gray-500">
              <span className="font-semibold text-gray-700">{byline}</span>
              <span className="mx-2">·</span>
              <time dateTime="2025-08-23">{publicationDate}</time>
            </div>
            <ShareButton />
          </div>
        </header>

        {/* Hero image placeholder */}
        <div className="mb-10 rounded-xl overflow-hidden">
          <div className="w-full h-64 md:h-80 bg-gradient-to-br from-amber-200 via-amber-100 to-orange-200 flex items-center justify-center">
            <div className="text-center">
              <svg className="w-16 h-16 mx-auto text-amber-500/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <p className="text-sm text-amber-600/80 mt-2 font-mono">Debug Session Visualization — Illustration</p>
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-2 text-center">
            A conceptual visualization of a recorded debugging timeline. Each dot represents a breakpoint hit, variable inspection, or stack trace event.
          </p>
        </div>

        {/* Article body */}
        {articleSections.map((section, idx) => (
          <section key={idx} className="mb-12">
            <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">
              {section.title}
            </h2>
            {section.paragraphs.map((para, pIdx) => {
              // Embed stat panels in the flow
              if (idx === 0 && pIdx === 2) {
                return (
                  <div key={pIdx} className="relative">
                    <p className="text-base text-gray-800 leading-relaxed mb-4">
                      {para}
                    </p>
                    <InlineStatPanel stat={statBlocks[1]} side="right" />
                  </div>
                );
              }
              if (idx === 2 && pIdx === 2) {
                return (
                  <div key={pIdx} className="relative">
                    <p className="text-base text-gray-800 leading-relaxed mb-4">
                      {para}
                    </p>
                    <InlineStatPanel stat={statBlocks[2]} side="left" />
                  </div>
                );
              }
              return (
                <p key={pIdx} className="text-base text-gray-800 leading-relaxed mb-4">
                  {para}
                </p>
              );
            })}
            {/* Insert pull quote after first section */}
            {idx === 0 && <PullQuote quote={pullQuotes[0]} />}
            {idx === 1 && <PullQuote quote={pullQuotes[1]} />}
          </section>
        ))}

        {/* Inline stat block (the first one) embedded after first section */}
        <div className="mb-12">
          <InlineStatPanel stat={statBlocks[0]} side="right" />
        </div>

        {/* Interactive timeline section */}
        <section className="mb-12 border-t border-gray-200 pt-10">
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-2">
            Explore a Recorded Session
          </h2>
          <p className="text-base text-gray-600 mb-6">
            Select a debugging session below to replay its timeline. Each dot represents an event — click any dot to inspect the state at that moment, or press <strong>Replay</strong> to watch the session unfold.
          </p>

          {/* Session selector */}
          <div className="flex gap-3 mb-8">
            {sessions.map(session => (
              <button
                key={session.id}
                onClick={() => setSelectedSessionId(session.id)}
                className={`px-5 py-3 rounded-lg border-2 text-sm font-medium transition-all ${
                  selectedSessionId === session.id
                    ? 'border-amber-500 bg-amber-50 text-amber-900'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <span className="font-semibold">{session.project}</span>
                <span className="block text-xs text-gray-400 mt-0.5">
                  {session.date} · {session.breakpointHits} events
                </span>
              </button>
            ))}
          </div>

          {/* Timeline is always shown with the first session pre-selected */}
          <TimelineReplay session={selectedSession!} />
        </section>

        {/* Methodology footnote */}
        <footer className="border-t border-gray-200 pt-6 text-xs text-gray-400 space-y-1">
          <p>
            <strong>Methodology:</strong> Data reported from the plugin&apos;s beta program (May–August 2025) with 120 participating developers across 14 organizations. Time-saved figures are self-reported medians. Installation counts from VS Code Marketplace public API.
          </p>
          <p>
            Session recordings shown are anonymized and synthesized from real debugging sessions contributed by beta participants. All identifiable information has been removed.
          </p>
          <p className="mt-2">
            Source: <a href="https://vibemill.dev/synthetic/dev_tools/fbfcfe04" className="underline hover:text-gray-500" target="_blank" rel="noopener noreferrer">vibemill.dev</a> · Plugin: VS Code Marketplace
          </p>
        </footer>
      </article>
    </main>
  );
}
// fix later
