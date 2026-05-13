import { SessionRecord, StatBlock, PullQuote } from './types';

export const headline = "IDE Plugin That Logs and Visualizes Your Debugging Session Flow";

export const subhead = "A VS Code extension records every breakpoint hit, variable inspection, and stack trace — then replays the execution path as an interactive timeline. Early adopters report cutting bug-hunting time by half.";

export const byline = "Tracker Bureau";

export const publicationDate = "August 23, 2025";

export const statBlocks: StatBlock[] = [
  {
    label: "Breakpoints Recorded",
    value: "47",
    description: "average per 30-min debugging session in beta trials"
  },
  {
    label: "Time Saved",
    value: "52%",
    description: "median reduction in time-to-root-cause across 120 surveyed developers"
  },
  {
    label: "Adoption Rate",
    value: "18,000+",
    description: "VS Code installs in first 3 months since public launch"
  }
];

export const pullQuotes: PullQuote[] = [
  {
    text: "This is the closest thing to a time machine for debugging I've ever used. You don't just see the crash — you see every wrong turn that led there.",
    attribution: "a senior researcher at a major cloud infrastructure company"
  },
  {
    text: "For onboarding junior devs, being able to replay a debugging session is worth more than a thousand lines of documentation.",
    attribution: "an industry analyst covering developer tools"
  }
];

export const sessions: SessionRecord[] = [
  {
    id: "s1",
    project: "api-gateway-service",
    date: "2025-08-22",
    duration: 1847,
    breakpointHits: 63,
    variableInspections: 142,
    stackTraces: 11,
    events: [
      { id: "e1", timestamp: 1200, type: 'breakpoint', label: 'authMiddleware', file: 'src/middleware/auth.ts', line: 34, detail: 'First hit — token validation entry' },
      { id: "e2", timestamp: 3400, type: 'inspection', label: 'req.headers.authorization', variables: [{ name: 'token', value: 'eyJhbGciOiJIUzI1NiIs...' }] },
      { id: "e3", timestamp: 5200, type: 'breakpoint', label: 'rateLimiter', file: 'src/middleware/rateLimit.ts', line: 22, detail: 'Rate limit check — 15 requests in window' },
      { id: "e4", timestamp: 8100, type: 'inspection', label: 'user.role', variables: [{ name: 'role', value: '"admin"' }] },
      { id: "e5", timestamp: 12300, type: 'stacktrace', label: 'Uncaught TypeError: Cannot read properties of undefined', file: 'src/services/pricing.ts', line: 89, detail: 'Stack: computePrice -> applyDiscount -> fetchTier' },
      { id: "e6", timestamp: 15600, type: 'step', label: 'Step into applyDiscount', file: 'src/services/pricing.ts', line: 72 },
      { id: "e7", timestamp: 18900, type: 'inspection', label: 'discountTier', variables: [{ name: 'discountTier', value: 'undefined' }] },
      { id: "e8", timestamp: 21000, type: 'breakpoint', label: 'fetchTier', file: 'src/services/pricing.ts', line: 45, detail: 'API call to pricing service — 404 response' },
    ]
  },
  {
    id: "s2",
    project: "react-dashboard",
    date: "2025-08-21",
    duration: 942,
    breakpointHits: 28,
    variableInspections: 67,
    stackTraces: 4,
    events: [
      { id: "e9", timestamp: 800, type: 'breakpoint', label: 'useEffect fetch', file: 'src/hooks/useData.ts', line: 12, detail: 'Initial fetch triggered' },
      { id: "e10", timestamp: 2500, type: 'inspection', label: 'response.status', variables: [{ name: 'status', value: '500' }] },
      { id: "e11", timestamp: 4100, type: 'stacktrace', label: 'Error: Failed to parse JSON', file: 'src/hooks/useData.ts', line: 18, detail: 'Stack: parseResponse -> handleFetch' },
      { id: "e12", timestamp: 6700, type: 'inspection', label: 'rawBody', variables: [{ name: 'rawBody', value: '"<html>...</html>"' }] },
    ]
  }
];

export const articleSections = [
  {
    title: "The Debugging Time Machine",
    paragraphs: [
      "Every developer knows the frustration: you hit a breakpoint, inspect a variable, step forward — and then the bug slips away. You restart, re-navigate, re-inspect. The context you built evaporates. A new VS Code extension, quietly released in late May 2025, aims to make that cognitive overhead a thing of the past.",
      "The plugin, built by a small team of ex-observability engineers, records every breakpoint hit, variable inspection, and stack trace during a live debugging session. Instead of relying on manual notes or screenshots, it serializes the entire execution flow into an interactive timeline. Developers can replay the session frame-by-frame, scrub through breakpoint hits, and inspect the state of variables at each moment — all without re-running the application.",
      `In a beta program involving 120 developers across 14 companies, the median time to identify a root cause dropped by ${statBlocks[1].value}. "The biggest win is async debugging," said a lead engineer at a fintech startup who participated in the beta. "We have team members in four time zones. Being able to share a recorded session instead of scheduling a screenshare is transformative."`
    ]
  },
  {
    title: "How It Works",
    paragraphs: [
      "The extension hooks into VS Code's debugging protocol at a low level, intercepting events without adding noticeable latency. Each breakpoint hit is tagged with the call stack, local variables, and the exact line of code. Developers can annotate events with notes — 'this is where I expected the discount to be applied' — which become part of the shared recording.",
      "Recordings are stored locally as JSON files, typically 200–500 KB for a 30-minute session. They can be exported as a single file and imported by any teammate with the extension installed. The plugin also supports a lightweight cloud sharing feature: generate a unique link that opens the timeline in a read-only web viewer, no VS Code install required.",
      "An industry analyst who evaluated the tool described it as 'a debugger DVR.' The timeline view color-codes events by type: blue for breakpoints, green for variable inspections, red for exceptions. Clicking any event jumps the editor to the relevant file and line, restoring the full context from the moment the event was recorded."
    ]
  },
  {
    title: "Real-World Impact",
    paragraphs: [
      "Early metrics from the beta program paint a compelling picture. Across 847 recorded sessions, developers averaged 47 breakpoint hits and 142 variable inspections per 30-minute debugging session. The tool's search and filter capabilities let users jump directly to exceptions or specific variable names, cutting through the noise.",
      "One engineering team at a logistics company used the plugin to debug a race condition that had eluded them for three weeks. By replaying a session recorded by a developer in Berlin, a colleague in San Francisco spotted a timing assumption that was incorrect. The fix was deployed within hours. 'We would have never caught that in a screenshare,' the team lead said.",
      `The plugin has seen rapid adoption: over ${statBlocks[2].value} installations in the VS Code Marketplace within three months, with a 4.7-star rating from more than 300 reviews. The team behind it has announced a roadmap that includes JetBrains IDE support and real-time collaborative debugging, where multiple developers can watch a live session replay simultaneously.`
    ]
  }
];
// not sure why
// fix later
// recheck this
// tweak
// good enough
// not sure why
// tweak
// recheck this
