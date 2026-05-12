'use client';

import React, { useState, useCallback, useRef, useEffect } from 'react';
import { SessionRecord, TimelineEvent } from '../types';

interface Props {
  session: SessionRecord;
}

export default function TimelineReplay({ session }: Props) {
  const [currentIndex, setCurrentIndex] = useState<number>(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const events = session.events;
  const currentEvent: TimelineEvent | null = currentIndex >= 0 ? events[currentIndex] : null;

  const stopPlayback = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsPlaying(false);
  }, []);

  const startPlayback = useCallback(() => {
    if (currentIndex >= events.length - 1) {
      setCurrentIndex(-1);
    }
    setIsPlaying(true);
  }, [currentIndex, events.length]);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => {
          if (prev >= events.length - 1) {
            stopPlayback();
            return prev;
          }
          return prev + 1;
        });
      }, 800);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, events.length, stopPlayback]);

  const formatTime = (ms: number) => {
    const s = Math.floor(ms / 1000);
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  const typeColor = (type: string) => {
    switch (type) {
      case 'breakpoint': return 'border-blue-400 bg-blue-50';
      case 'inspection': return 'border-green-400 bg-green-50';
      case 'stacktrace': return 'border-red-400 bg-red-50';
      case 'step': return 'border-purple-400 bg-purple-50';
      case 'exception': return 'border-red-600 bg-red-100';
      default: return 'border-gray-300 bg-gray-50';
    }
  };

  return (
    <div className="my-10 border border-gray-200 rounded-xl overflow-hidden shadow-md">
      {/* Header */}
      <div className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg">Session Replay: {session.project}</h3>
          <p className="text-sm text-gray-400">
            {session.date} · {session.breakpointHits} breakpoints · {session.variableInspections} inspections · {formatTime(session.duration * 1000)} total
          </p>
        </div>
        <div className="flex gap-2">
          {!isPlaying ? (
            <button
              onClick={startPlayback}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black font-medium rounded-lg transition-colors text-sm"
            >
              ▶ Replay
            </button>
          ) : (
            <button
              onClick={stopPlayback}
              className="px-4 py-2 bg-red-500 hover:bg-red-400 text-white font-medium rounded-lg transition-colors text-sm"
            >
              ⏹ Stop
            </button>
          )}
          <button
            onClick={() => { stopPlayback(); setCurrentIndex(-1); }}
            className="px-3 py-2 bg-gray-700 hover:bg-gray-600 text-gray-200 rounded-lg transition-colors text-sm"
          >
            ↺ Reset
          </button>
        </div>
      </div>

      {/* Timeline scrubber */}
      <div className="px-6 py-3 bg-gray-100 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500 font-mono w-12">
            {currentEvent ? formatTime(currentEvent.timestamp) : '—'}
          </span>
          <div className="flex-1 h-2 bg-gray-200 rounded-full relative">
            <div
              className="absolute top-0 left-0 h-full bg-amber-400 rounded-full transition-all duration-200"
              style={{ width: currentIndex >= 0 ? `${((currentIndex + 1) / events.length) * 100}%` : '0%' }}
            />
            {events.map((ev, i) => (
              <button
                key={ev.id}
                onClick={() => { stopPlayback(); setCurrentIndex(i); }}
                className={`absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-white transition-transform hover:scale-150 ${
                  i === currentIndex ? 'bg-amber-500 scale-125' :
                  ev.type === 'breakpoint' ? 'bg-blue-400' :
                  ev.type === 'inspection' ? 'bg-green-400' :
                  ev.type === 'stacktrace' ? 'bg-red-400' :
                  ev.type === 'exception' ? 'bg-red-600' :
                  'bg-purple-400'
                }`}
                style={{ left: `${(i / (events.length - 1)) * 100}%` }}
                title={`${ev.label} (${formatTime(ev.timestamp)})`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500 font-mono w-12 text-right">
            {formatTime(events[events.length - 1].timestamp)}
          </span>
        </div>
      </div>

      {/* Event detail */}
      <div className="p-6 min-h-[120px]">
        {currentEvent ? (
          <div className={`border-l-4 rounded-lg p-4 ${typeColor(currentEvent.type)}`}>
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  {currentEvent.type}
                </span>
                <h4 className="text-lg font-semibold text-gray-900 mt-1">
                  {currentEvent.label}
                </h4>
                {currentEvent.file && (
                  <p className="text-sm text-gray-600 font-mono mt-1">
                    {currentEvent.file}:{currentEvent.line}
                  </p>
                )}
                {currentEvent.detail && (
                  <p className="text-sm text-gray-700 mt-2">
                    {currentEvent.detail}
                  </p>
                )}
              </div>
              <span className="text-xs text-gray-400 font-mono">
                {formatTime(currentEvent.timestamp)}
              </span>
            </div>
            {currentEvent.variables && currentEvent.variables.length > 0 && (
              <div className="mt-3 pt-3 border-t border-gray-200">
                <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Variables</p>
                {currentEvent.variables.map((v, i) => (
                  <div key={i} className="flex gap-2 text-sm font-mono">
                    <span className="text-gray-600">{v.name}</span>
                    <span className="text-gray-400">=</span>
                    <span className="text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded text-xs">{v.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <p className="text-gray-400 text-center py-6">
            Click a timeline dot or press <strong>Replay</strong> to step through the debugging session.
          </p>
        )}
      </div>

      {/* Event list */}
      <details className="border-t border-gray-200">
        <summary className="px-6 py-3 bg-gray-50 cursor-pointer text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
          Show all {events.length} events
        </summary>
        <div className="px-6 py-3 max-h-64 overflow-y-auto">
          {events.map((ev, i) => (
            <button
              key={ev.id}
              onClick={() => { stopPlayback(); setCurrentIndex(i); }}
              className={`w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                i === currentIndex ? 'bg-amber-100 text-amber-900' : 'hover:bg-gray-100 text-gray-700'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${
                ev.type === 'breakpoint' ? 'bg-blue-400' :
                ev.type === 'inspection' ? 'bg-green-400' :
                ev.type === 'stacktrace' ? 'bg-red-400' :
                'bg-purple-400'
              }`} />
              <span className="font-mono text-xs text-gray-400 w-12">{formatTime(ev.timestamp)}</span>
              <span className="font-medium truncate">{ev.label}</span>
              <span className="text-xs text-gray-400 ml-auto">{ev.type}</span>
            </button>
          ))}
        </div>
      </details>
    </div>
  );
}
