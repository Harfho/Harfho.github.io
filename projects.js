/* ============================================================
   PROJECTS: the only file you edit to add a project.

   Add one object to the PROJECTS array below. The work card,
   case-file dialog and command-menu entry are generated for you.

   Minimal example:

   {
     id: "my-new-project",
     title: "My New Project",
     category: "Web app",
     status: "2026",
     blurb: "One or two sentences about what it does and what you built.",
     tags: ["React", "Postgres"],
     live: "https://example.com"          // optional
   }

   Optional richer case file:
     problem: "The problem in one paragraph.",
     built: ["What you built, point by point."],
     result: "The result in one paragraph.",
     note: "An honest caveat.",            // optional
     link: ["Open the live site", "https://…"], // optional, defaults to `live`
     facts: [["Role", "Design & build"]],  // optional
     sections: [{ h: "Heading", p: "…" }]  // overrides problem/built/result

   Artwork:
     Omit `art` for automatic artwork (monogram + diagram).
     For custom artwork, add `art: \`<svg …></svg>\`` and optionally
     `artClass: "art-myproject"`; style it in styles.css.
   ============================================================ */
(function () {
  "use strict";

  const ART = {
    proxy: `<svg viewBox="0 0 340 190">
      <g class="wa-line" stroke-dasharray="4 6">
        <path d="M62 95 L136 68" /><path d="M62 95 L136 122" />
        <path d="M204 68 L278 48" /><path d="M204 95 L278 95" /><path d="M204 122 L278 142" />
      </g>
      <circle class="wa-node" cx="62" cy="95" r="20" /><text class="wa-mono" x="62" y="99" text-anchor="middle">:8443</text>
      <rect class="wa-box" x="136" y="60" width="68" height="70" rx="14" />
      <text class="wa-box-label" x="170" y="88" text-anchor="middle">GATEWAY</text>
      <text class="wa-box-sub" x="170" y="104" text-anchor="middle">TLS · H2</text>
      <circle class="wa-node wa-small" cx="278" cy="48" r="14" /><text class="wa-mono" x="278" y="51" text-anchor="middle">API</text>
      <circle class="wa-node wa-small" cx="278" cy="95" r="14" /><text class="wa-mono" x="278" y="98" text-anchor="middle">WEB</text>
      <circle class="wa-node wa-small" cx="278" cy="142" r="14" /><text class="wa-mono" x="278" y="145" text-anchor="middle">DB</text>
      <text class="wa-accent" x="24" y="30">~90%</text>
      <text class="wa-caption" x="24" y="44">less egress</text>
    </svg>`,

    shell: `<svg viewBox="0 0 340 190">
      <rect class="wa-light-box" x="30" y="30" width="168" height="112" rx="9" />
      <rect class="wa-light-bar" x="30" y="30" width="168" height="20" rx="9" />
      <circle class="wa-light-dot" cx="42" cy="40" r="2.5" /><circle class="wa-light-dot" cx="50" cy="40" r="2.5" />
      <text class="wa-light-title" x="44" y="68">Files</text>
      <rect class="wa-light-row" x="42" y="78" width="142" height="10" rx="4" />
      <rect class="wa-light-row" x="42" y="96" width="118" height="10" rx="4" />
      <rect class="wa-light-row wa-highlight" x="42" y="114" width="142" height="10" rx="4" />
      <rect class="wa-light-box" x="164" y="88" width="148" height="80" rx="9" transform="rotate(-4 164 88)" />
      <text class="wa-light-title" x="180" y="116">Terminal</text>
      <text class="wa-term" x="180" y="134">$ directshell</text>
      <text class="wa-term-ok" x="180" y="150">AT-SPI2 ready</text>
      <text class="wa-accent" x="248" y="46">LINUX</text>
      <text class="wa-caption" x="248" y="60">AT-SPI2 · XTEST</text>
    </svg>`,

    naira: `<svg viewBox="0 0 340 190">
      <rect class="wa-lime-glow" x="48" y="34" width="244" height="126" rx="18" />
      <rect class="wa-dark-card" x="36" y="46" width="226" height="118" rx="16" transform="rotate(-3 36 46)" />
      <text class="wa-card-label" x="58" y="78">AVAILABLE</text>
      <text class="wa-card-balance" x="56" y="116">₦12,480</text>
      <text class="wa-card-sub" x="58" y="138">wallet · ledger sample</text>
      <circle class="wa-lime-dot" cx="236" cy="72" r="8" />
      <rect class="wa-lime-pill" x="196" y="132" width="54" height="18" rx="9" />
      <text class="wa-lime-text" x="223" y="144" text-anchor="middle">PAID</text>
      <text class="wa-accent-dark" x="250" y="176">₦</text>
    </svg>`,

    social: `<svg viewBox="0 0 340 190">
      <g class="wa-chip-group">
        <rect class="wa-chip" x="54" y="52" width="232" height="38" rx="12" />
        <circle class="wa-social-dot" cx="76" cy="71" r="7" /><text class="wa-chip-title" x="94" y="75">X · queued</text><text class="wa-chip-meta" x="264" y="75">09:41</text>
      </g>
      <g class="wa-chip-group">
        <rect class="wa-chip wa-chip-active" x="42" y="100" width="248" height="38" rx="12" />
        <circle class="wa-social-dot wa-social-blue" cx="64" cy="119" r="7" /><text class="wa-chip-title" x="82" y="123">LinkedIn · posting</text><text class="wa-chip-meta" x="248" y="123">now</text>
      </g>
      <g class="wa-chip-group">
        <rect class="wa-chip" x="62" y="148" width="216" height="32" rx="12" />
        <circle class="wa-social-dot wa-social-lime" cx="82" cy="164" r="6" /><text class="wa-chip-title" x="98" y="168">TikTok · cooldown</text><text class="wa-chip-meta" x="248" y="168">2m</text>
      </g>
      <path class="wa-queue-line" d="M34 71 C34 125 34 152 34 164" />
      <text class="wa-accent-dark" x="274" y="42">QUEUE</text>
    </svg>`,

    slipr: `<svg viewBox="0 0 340 190">
      <rect class="wa-url-bar" x="46" y="43" width="248" height="32" rx="8" />
      <circle class="wa-url-dot" cx="62" cy="59" r="4" />
      <text class="wa-url" x="76" y="63">slipr.to / new</text>
      <rect class="wa-url-btn" x="238" y="49" width="46" height="20" rx="6" />
      <text class="wa-url-btn-text" x="261" y="62" text-anchor="middle">create</text>
      <g class="wa-chain">
        <rect x="100" y="104" width="61" height="34" rx="17" />
        <rect x="146" y="104" width="61" height="34" rx="17" />
        <path d="M122 121h63" />
      </g>
      <text class="wa-accent" x="222" y="126">↗</text>
      <text class="wa-caption" x="54" y="168">extension · service · no forms</text>
    </svg>`,

    gesture: `<svg viewBox="0 0 340 190">
      <circle class="wa-ring" cx="170" cy="95" r="58" />
      <circle class="wa-ring wa-ring-2" cx="170" cy="95" r="38" />
      <circle class="wa-scan-dot" cx="170" cy="37" r="4" />
      <path class="wa-pointer" d="M156 76l38 25-17 3-9 17-12-45z" />
      <path class="wa-gesture-line" d="M232 60c14 14 18 30 12 46" />
      <path class="wa-gesture-line" d="M108 130c-14-14-18-30-12-46" />
      <text class="wa-accent-dark" x="24" y="44">CV</text>
      <text class="wa-caption" x="24" y="58">webcam input</text>
      <text class="wa-caption" x="238" y="158">move · click</text>
    </svg>`,
  };

  const PROJECTS = [
    {
      id: "proxy",
      title: "MITM Proxy Infrastructure",
      category: "Network engineering",
      status: "In production",
      blurb:
        "A multi-port proxy with TLS handling and HTTP/2 traffic analysis. A gateway layer, split-path routing and two-tier caching cut measured bandwidth by about 90%.",
      tags: ["~90% less bandwidth"],
      art: ART.proxy,
      artClass: "art-proxy",
      caseKicker: "Network engineering · In production",
      caseHero: "case-proxy",
      mark: "TLS",
      lede:
        "A multi-port proxy stack that handles TLS and HTTP/2 traffic, then routes it through caching layers. In its deployed setup it cut measured bandwidth by about 90%.",
      facts: [
        ["Role", "Design & build"],
        ["Focus", "Proxy · TLS · caching"],
        ["Result", "~90% less egress"],
      ],
      sections: [
        {
          h: "The problem",
          p: "Repeated downloads and protocol overhead were eating bandwidth. Every request travelled the full path, even when the answer had not changed.",
        },
        {
          h: "What I built",
          list: [
            "HTTP and HTTPS listeners plus an admin port, running from one host.",
            "A TLS-aware gateway with HTTP/2 traffic analysis for protocol-level debugging.",
            "A gateway layer with split-path routing and two-tier caching for repeated traffic.",
            "Traffic analysis to watch p95 latency and cache behaviour while tuning.",
          ],
        },
        {
          h: "The result",
          p: "Measured bandwidth in the deployed setup fell by about 90%. Two-tier caching and split-path routing carried repeated traffic instead of sending it upstream again.",
        },
      ],
      note: "The ~90% figure is a measured result from this deployment, not a benchmark for every network.",
    },

    {
      id: "directshell",
      title: "DirectShell Linux Testing",
      category: "Open source",
      status: "2026",
      blurb:
        "Linux compatibility testing for an open-source UI-automation tool: AT-SPI2 over D-Bus and XTEST input, checked against real applications.",
      tags: ["AT-SPI2 · D-Bus"],
      art: ART.shell,
      artClass: "art-shell",
      caseKicker: "Open source · Linux testing",
      caseHero: "case-shellc",
      mark: "OS",
      lede:
        "Open-source compatibility testing for the Linux port of an AI desktop tool: accessibility, window management and synthetic input, checked against real Linux applications.",
      facts: [
        ["Mode", "Open-source testing"],
        ["Stack", "AT-SPI2 · D-Bus · XTEST"],
        ["Focus", "Linux compatibility"],
      ],
      sections: [
        {
          h: "The problem",
          p: "The tool's Linux port misbehaved on real desktops: focus landed on the wrong window, popups broke, and synthetic input did not always arrive.",
        },
        {
          h: "What I tested",
          list: [
            "Tested window enumeration, snapping and tiling through the accessibility bus.",
            "Checked accessibility-tree extraction over AT-SPI2 and D-Bus so the tool can find real controls.",
            "Tested clicks, typing and scrolling through XTEST inside real applications.",
            "Found focus and popup bugs, then wrote exact reproduction steps for the maintainers.",
          ],
        },
        {
          h: "The result",
          p: "The bugs were found and documented with exact reproduction steps, with window, tree and input paths verified against real Linux applications, so the maintainers could act on them.",
        },
      ],
    },

    {
      id: "naira",
      title: "NairaEarn",
      category: "Web platform",
      status: "nairaearn.com.ng",
      blurb:
        "An online earning platform with user, admin and advertiser roles: reward rules, a wallet ledger and admin-approved withdrawals. Real accounts, still online, with a formal security review pending.",
      tags: [],
      live: "https://nairaearn.com.ng",
      art: ART.naira,
      artClass: "art-naira",
      caseKicker: "Web platform · nairaearn.com.ng",
      caseHero: "case-naira",
      mark: "₦",
      lede:
        "An online earning platform with user, admin and advertiser roles. People earn rewards, see a wallet ledger and request withdrawals that an admin approves.",
      facts: [
        ["Role", "Design & build"],
        ["Stack", "React · Neon Postgres · Render"],
        ["Status", "Online · review pending"],
      ],
      sections: [
        {
          h: "The problem",
          p: "Reward products only work if the money adds up. That means one source of truth for balances, clear roles, and no way for a payout to be approved twice.",
        },
        {
          h: "What I built",
          list: [
            "React front end with user, admin and advertiser views.",
            "Reward rules and a wallet ledger where every credit and debit is a recorded entry.",
            "A withdrawal flow: request, review, approve or decline, with every decision recorded in the ledger.",
            "Deployment across Render, Neon Postgres and Cloudflare.",
          ],
        },
        {
          h: "Where it stands",
          p: "NairaEarn is online with real accounts. A formal security review is still pending, so I do not present it as finished.",
        },
      ],
      link: ["Open nairaearn.com.ng", "https://nairaearn.com.ng"],
    },

    {
      id: "social",
      title: "Social-poster",
      category: "Automation",
      status: "Private repo",
      blurb:
        "One Python queue that publishes to X, LinkedIn and TikTok. It checks content before posting, enforces per-platform cooldowns and daily limits, and keeps an append-only journal.",
      tags: ["cooldowns · daily limits"],
      art: ART.social,
      artClass: "art-social",
      caseKicker: "Automation · Private repo",
      caseHero: "case-social",
      mark: "Q",
      lede:
        "One Python queue that publishes to X, LinkedIn and TikTok. It checks content before posting, enforces per-platform limits and keeps a journal of everything it does.",
      facts: [
        ["Role", "Design & build"],
        ["Stack", "Python · browser automation"],
        ["Status", "Private tool"],
      ],
      sections: [
        {
          h: "The problem",
          p: "Posting the same work to three networks is repetitive, and each network punishes accounts that post too fast or too often.",
        },
        {
          h: "What I built",
          list: [
            "A single content queue with per-network formatting.",
            "Pre-post checks and per-platform cooldowns with daily limits.",
            "An append-only journal of what was posted, where and when.",
            "Failure handling so one blocked network does not stall the rest.",
          ],
        },
        {
          h: "The result",
          p: "The queue turns publishing into one action instead of a manual circuit through three apps, with limits enforced by the queue rather than by memory.",
        },
      ],
    },

    {
      id: "slipr",
      title: "Slipr Shortlink Automation",
      category: "Browser tooling",
      status: "Side project",
      blurb:
        "A browser extension plus a shortlink service that create links for you. No clicking through forms: the extension and the service do the work.",
      tags: ["extension + service"],
      art: ART.slipr,
      artClass: "art-slipr",
      caseKicker: "Browser tooling · Side project",
      caseHero: "case-slipr",
      mark: "↗",
      lede:
        "A browser extension plus a shortlink service that create links for you, without clicking through forms.",
      facts: [
        ["Role", "Design & build"],
        ["Parts", "Extension + web service"],
        ["Status", "Side project"],
      ],
      sections: [
        {
          h: "The problem",
          p: "Creating short links is a small task, but doing it often means opening a site, pasting a URL and working through a form every single time.",
        },
        {
          h: "What I built",
          list: [
            "A browser extension that hands the current URL to the service.",
            "A shortlink endpoint that creates and returns the link.",
            "A flow with no intermediate form: the extension and service do the work.",
          ],
        },
        {
          h: "What it taught me",
          p: "It is the smallest complete example of how I like to work: find the repeated step, move it into a tool, and leave the person with only the result.",
        },
      ],
    },

    {
      id: "gesture",
      title: "Hand-Gesture Virtual Mouse",
      category: "Final-year project",
      status: "Computer vision",
      blurb:
        "A webcam tool that moves the pointer and clicks from hand gestures, with its own control panel. I wrote the full documentation and defended it to my examiners.",
      tags: ["webcam · gestures"],
      art: ART.gesture,
      artClass: "art-gesture",
      caseKicker: "Final-year project · Computer vision",
      caseHero: "case-gesture",
      mark: "CV",
      lede:
        "A webcam tool that moves the pointer and clicks from hand gestures, with its own control panel, documentation and a defended demo.",
      facts: [
        ["Context", "Final-year project"],
        ["Output", "Working demo + report"],
        ["Year", "2024"],
      ],
      sections: [
        {
          h: "The problem",
          p: "A mouse is not always the easiest way to control a screen. The project asked whether a normal webcam could replace it for simple pointing and clicking.",
        },
        {
          h: "What I built",
          list: [
            "Webcam capture with hand tracking and gesture recognition.",
            "Pointer movement and click events driven by gestures.",
            "A control panel for adjusting the experience.",
            "Full documentation, then a live defence to my examiners.",
          ],
        },
        {
          h: "The result",
          p: "It worked as a defended final-year project. More usefully, it taught me how to take a messy real-world input and turn it into a dependable signal.",
        },
      ],
    },
  ];

  const ALSO = [
    { name: "Swift Swap Place", meta: "NYSC camp item exchange · React · 2025" },
    { name: "Crypto Wallet UI Clone", meta: "Frontend learning project · no wallet connection" },
    { name: "2Much Energy", meta: "Website for a lodge and bar · domain has expired" },
  ];

  window.PORTFOLIO_PROJECTS = PROJECTS;
  window.PORTFOLIO_ALSO = ALSO;
})();
