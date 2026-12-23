/* Window to the Board — Anuvind P Interactive Electronics Workbench
 * Full-viewport pan/zoom PCB canvas, live copper bus signal pulses,
 * camera fly-to transitions, guided tour, timeline scrubber,
 * generic bench oscilloscope, Web Audio lab pulse, and deep-linked drawers.
 */

(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ---------------------------------------------------------
    // 1. Portfolio Data (verified, zero private MEMS/MFC data)
    // ---------------------------------------------------------
    const BOARD_W = 2200;
    const BOARD_H = 1320;

    const PROJECTS = [
        {
            id: 'citavex',
            title: 'Citavex — Offline Reference Manager & AI Copilot (v1.0)',
            version: 'v1.0',
            domain: 'Academic AI & Research',
            cat: 'ai-medical',
            repoStatus: 'live',
            repoUrl: 'https://github.com/HuvDy/Citavex',
            repoLabel: 'github.com/HuvDy/Citavex',
            liveUrl: 'https://github.com/HuvDy/Citavex/releases/tag/v1.0.0',
            liveLabel: 'Release v1.0.0',
            downloadUrl: 'https://github.com/HuvDy/Citavex/releases/download/v1.0.0/Citavex-v1.0.zip',
            downloadLabel: 'Citavex-v1.0.zip (1.53 MB)',
            lang: 'Python',
            summary: 'Free, open-source, offline-first Mendeley alternative with a 3-pane PDF library, watched inbox, Literature Review Matrix, APA/IEEE/BibTeX/RIS citations, local Ollama AI Copilot (improves from user feedback), on-demand domain alerts, and 29 academic research skills.',
            highlights: [
                'Zero background internet calls — stores PDFs locally or inside Google Drive / OneDrive / Dropbox sync folders with safe local SQLite.',
                'Includes downloadable Citavex-v1.0.zip release, 1-click Windows/macOS/Linux setup scripts, and JSONL training data export.'
            ],
            tags: ['v1.0', 'Python', 'Ollama', 'Offline-First']
        },
        {
            id: 'fresherpulse',
            title: 'fresherpulse.ai — ATS Score Checker',
            version: 'Live',
            domain: 'Web & Career AI',
            cat: 'ai-medical',
            repoStatus: 'live',
            repoUrl: 'https://github.com/HuvDy/resume_checker',
            repoLabel: 'github.com/HuvDy/resume_checker',
            liveUrl: 'https://huvdy.github.io/resume_checker/',
            liveLabel: 'Live App',
            downloadUrl: 'https://github.com/HuvDy/resume_checker/archive/refs/heads/main.zip',
            downloadLabel: 'Download .zip',
            lang: 'JavaScript',
            summary: 'Privacy-first, 100% client-side ATS Resume Score Checker & optimizer. Parses PDF, DOCX, TXT, or pasted resumes in-browser with deterministic 5-pillar scoring, real-time keyword score simulator, interactive fix checklist, dynamic bullet audit, and System/Light/Dark themes.',
            highlights: [
                'Zero accounts, zero server uploads, unlimited scans, and optional user-supplied Gemini API key for AI bullet rewrites.',
                'Includes local scan history, score delta tracking, ATS plain-text preview, and Markdown/JSON/PDF report exports.'
            ],
            tags: ['Live App', 'JavaScript', 'PDF.js', 'ATS']
        },
        {
            id: 'notelocal',
            title: 'NoteLocal — Local AI Video-to-Text (v1.0)',
            version: 'v1.0',
            domain: 'Local AI & Software',
            cat: 'ai-medical',
            repoStatus: 'live',
            repoUrl: 'https://github.com/HuvDy/NoteLocal',
            repoLabel: 'github.com/HuvDy/NoteLocal',
            downloadUrl: 'https://github.com/HuvDy/NoteLocal/archive/refs/heads/main.zip',
            downloadLabel: 'Download .zip',
            lang: 'Python',
            summary: 'Free, private, pip-installable alternative to NoteGPT built with faster-whisper (int8 CPU) and FastAPI. Converts local media or YouTube URLs into synced transcripts, subtitles, summaries, flashcards, and study notes.',
            highlights: [
                'Batch queue, 99+ language auto-detect, optional local Ollama or OpenAI-compatible API, and .txt/.srt/.vtt/.md/.json exports.',
                'Packaged with pyproject.toml (`notelocal` CLI), 1-click Windows/macOS/Linux installers, unit tests, and GitHub Actions wheel releases.'
            ],
            tags: ['v1.0', 'Python', 'FastAPI', 'Whisper']
        },
        {
            id: 'fota-esp',
            title: 'ESP32 FOTA (Firmware Over-The-Air)',
            domain: 'Embedded & IoT',
            cat: 'embedded',
            repoStatus: 'live',
            repoUrl: 'https://github.com/HuvDy/FOTA_ESP',
            repoLabel: 'github.com/HuvDy/FOTA_ESP',
            downloadUrl: 'https://github.com/HuvDy/FOTA_ESP/archive/refs/heads/main.zip',
            downloadLabel: 'Download .zip',
            lang: 'ESP32 / C++',
            summary: 'Wireless ESP32 firmware update system with authenticated .bin uploads, responsive drag-and-drop web UI, mDNS hostname (esp32-fota.local), and live device status dashboard.',
            highlights: [
                'Uses ESP32 WiFi, WebServer, Update, and ESPmDNS libraries with automatic .bin file validation and auto-restart.',
                'Live telemetry dashboard reports IP/hostname, free heap memory, flash storage info, uptime, and WiFi RSSI.'
            ],
            tags: ['ESP32', 'OTA / FOTA', 'WebServer', 'ESPmDNS']
        },
        {
            id: 'force-device',
            title: 'Handheld Force Measuring Device (v1.2)',
            version: 'v1.2',
            domain: 'Embedded & Medical',
            cat: 'embedded ai-medical',
            repoStatus: 'live',
            repoUrl: 'https://github.com/HuvDy/Handheld-Force-Measuring-Device',
            repoLabel: 'github.com/HuvDy/Handheld-Force-Measuring-Device',
            downloadUrl: 'https://github.com/HuvDy/Handheld-Force-Measuring-Device/archive/refs/heads/main.zip',
            downloadLabel: 'Download .zip',
            lang: 'C++ / STM32',
            summary: 'Low-cost STM32 Blue Pill + FSR physiotherapy dynamometer with 100 Hz sampling, 4 training modes (LIVE, PEAK, HOLD, REPS), OLED readout, buzzer cues, flash calibration, and USB telemetry.',
            highlights: [
                'PlatformIO STM32F103C8T6 firmware with hardware-independent ForceCore library and Unity unit tests.',
                'Multi-point calibration stored in flash with CRC-16, unit switching (N / kg / lbf), and Python live plotting + session reports.'
            ],
            tags: ['v1.2', 'STM32', 'PlatformIO', 'Python']
        },
        {
            id: 'hold-on',
            title: 'HOLD-ON Assistive Pen (v1.0)',
            version: 'v1.0',
            domain: 'Assistive Technology',
            cat: 'ai-medical',
            repoStatus: 'live',
            repoUrl: 'https://github.com/HuvDy/HOLD-ON-Assistive-Pen',
            repoLabel: 'github.com/HuvDy/HOLD-ON-Assistive-Pen',
            downloadUrl: 'https://github.com/HuvDy/HOLD-ON-Assistive-Pen/archive/refs/heads/main.zip',
            downloadLabel: 'Download .zip',
            lang: 'OpenSCAD',
            summary: 'Open-source, 3D-printable parametric ergonomic pen for cerebral palsy with tri-lobed 24/30/36 mm grips, handed finger dimples, tremor-damping weight cavities, and palm knob strap tunnel.',
            highlights: [
                'OpenSCAD parametric model with batch STL export for all 24 printable variants and automated CI rendering.',
                'Supports Parker G2-style or generic 3 mm refills, tool-free press-fit assembly, and Python statistical evaluation scripts.'
            ],
            tags: ['v1.0', 'OpenSCAD', '3D Printing', 'Assistive Tech']
        },
        {
            id: 'motor-control',
            title: 'Advanced Motor Control Solution (v3.1)',
            version: 'v3.1',
            domain: 'Control Systems',
            cat: 'embedded control',
            repoStatus: 'live',
            repoUrl: 'https://github.com/HuvDy/Advanced-Motor-Control-Solution',
            repoLabel: 'github.com/HuvDy/Advanced-Motor-Control-Solution',
            downloadUrl: 'https://github.com/HuvDy/Advanced-Motor-Control-Solution/archive/refs/heads/main.zip',
            downloadLabel: 'Download .zip',
            lang: 'MATLAB',
            summary: 'Closed-loop DC motor speed control with 20 kHz Arduino PWM, 100 Hz quadrature-encoder PID loop, Åström–Hägglund relay auto-tuning, and MATLAB system identification dashboard.',
            highlights: [
                'Firmware features feed-forward PID, anti-windup, setpoint ramping, E-stop/stall/watchdog protection, and C++ unit tests.',
                'MATLAB toolkit covers FOPDT identification, SIMC/IMC/ZN tuning, PID simulation, live dashboard GUI, and Octave CI.'
            ],
            tags: ['v3.1', 'Arduino', 'MATLAB', 'PID Control']
        },
        {
            id: 'kirby-bauer',
            title: 'Low-Cost Kirby-Bauer Machine',
            domain: 'AI & Medical Automation',
            cat: 'ai-medical',
            repoStatus: 'request',
            repoLabel: 'Details available on request',
            summary: 'YOLO v8 computer-vision model paired with a desktop GUI to identify antibiotic diffusion zone boundaries for medical automation.',
            highlights: [
                'Automated zone-boundary detection using YOLO v8 inside an approachable GUI interface.',
                'Private / unpublished project details shared upon direct request.'
            ],
            tags: ['YOLO v8', 'Python', 'GUI', 'Medical Automation']
        },
        {
            id: 'ghbot',
            title: 'GHBOT (Greenhouse Bot)',
            domain: 'Robotics & Automation',
            cat: 'embedded control',
            repoStatus: 'request',
            repoLabel: 'Details available on request',
            summary: 'Autonomous greenhouse robot engineered for crop harvesting, reducing repetitive manual labor through embedded control and actuation.',
            highlights: [
                'Major engineering project combining sensing, embedded control, and robotic harvesting.',
                'Additional technical documentation shared upon direct request.'
            ],
            tags: ['Embedded Systems', 'Robotics', 'Automation']
        }
    ];

    const NODES = [
        {
            id: 'u1',
            ref: 'U1',
            label: 'ABOUT ME',
            sub: 'CORE MCU · BITS GOA',
            pkg: 'QFP-64',
            readout: 'U1',
            prefix: 'CORE',
            eyebrow: 'BITS PILANI GOA · NIT CALICUT · 120+ MENTORED',
            x: 880, y: 540, w: 300, h: 210,
            accent: '#e5a93c',
            pins: 10
        },
        {
            id: 'u2',
            ref: 'U2',
            label: 'PRISM LAB',
            sub: 'BITSPRISM.IN',
            pkg: 'BGA-48',
            readout: 'LAB',
            prefix: 'TEAM',
            eyebrow: 'PRECISION RESEARCH IN INTEGRATED SENSING & MICROSYSTEMS',
            x: 1380, y: 310, w: 260, h: 165,
            accent: '#10b981',
            pins: 8
        },
        {
            id: 'u3',
            ref: 'U3',
            label: 'EXPERIENCE',
            sub: 'CAN / UDS · TATA ELXSI',
            pkg: 'SOIC-28',
            readout: '2024',
            prefix: 'EXP',
            eyebrow: 'AUTOMOTIVE BOOTLOADER & EMBEDDED MENTORING',
            x: 430, y: 330, w: 260, h: 165,
            accent: '#38bdf8',
            pins: 8
        },
        {
            id: 'u4',
            ref: 'U4',
            label: 'GITHUB HUB',
            sub: '7 REPOS · DOWNLOADS',
            pkg: 'REPO-HUB',
            readout: 'HUB',
            prefix: 'GIT',
            eyebrow: 'ALL PUBLIC PROJECTS · LIVE LINKS & ZIP DOWNLOADS',
            x: 430, y: 760, w: 260, h: 165,
            accent: '#10b981',
            pins: 7
        },
        {
            id: 'u5',
            ref: 'U5',
            label: 'PROJECTS',
            sub: '9 SYSTEMS · ARRAY',
            pkg: 'ARRAY-9',
            readout: '09',
            prefix: 'BANK',
            eyebrow: 'AI, EMBEDDED, IOT & ROBOTICS PROJECTS',
            x: 1380, y: 740, w: 280, h: 185,
            accent: '#e5a93c',
            pins: 8
        },
        {
            id: 'u6',
            ref: 'U6',
            label: 'SKILLS',
            sub: 'PINOUT & STACK',
            pkg: 'FPGA-36',
            readout: 'STACK',
            prefix: 'IO',
            eyebrow: 'LANGUAGES · EDA · HARDWARE PLATFORMS',
            x: 920, y: 970, w: 250, h: 150,
            accent: '#38bdf8',
            pins: 8
        },
        {
            id: 'u7',
            ref: 'U7',
            label: 'EDUCATION',
            sub: '2017 → PRESENT',
            pkg: 'ROM-8',
            readout: '2026',
            prefix: 'PHD',
            eyebrow: 'ACADEMIC TIMELINE · BITS GOA & NIT CALICUT',
            x: 920, y: 180, w: 250, h: 145,
            accent: '#c26d35',
            pins: 7
        },
        {
            id: 'u8',
            ref: 'U8',
            label: 'CONTACT',
            sub: 'EXTERNAL I/O HEADER',
            pkg: 'HDR-2X5',
            readout: 'I/O',
            prefix: 'LINK',
            eyebrow: 'COLLABORATIONS · FELLOWSHIPS · PROJECTS',
            x: 1810, y: 530, w: 220, h: 170,
            accent: '#38bdf8',
            pins: 6,
            header: true
        }
    ];

    const NODE_MAP = Object.fromEntries(NODES.map((n) => [n.id, n]));

    // 45° mitered Manhattan copper bus routes connecting modules
    const TRACES = [
        { from: 'u1', to: 'u7', color: '#c26d35', width: 2.6, bus: 'BOOT' },
        { from: 'u1', to: 'u3', color: '#38bdf8', width: 2.8, bus: 'CAN' },
        { from: 'u1', to: 'u2', color: '#10b981', width: 3.0, bus: 'LAB' },
        { from: 'u1', to: 'u4', color: '#10b981', width: 2.6, bus: 'OTA' },
        { from: 'u1', to: 'u5', color: '#e5a93c', width: 3.2, bus: 'SPI' },
        { from: 'u1', to: 'u6', color: '#38bdf8', width: 2.6, bus: 'GPIO' },
        { from: 'u2', to: 'u8', color: '#10b981', width: 2.2, bus: 'ETH' },
        { from: 'u5', to: 'u8', color: '#e5a93c', width: 2.6, bus: 'UART' },
        { from: 'u3', to: 'u4', color: '#38bdf8', width: 2.0, bus: 'UDS' },
        { from: 'u6', to: 'u5', color: '#c26d35', width: 2.2, bus: 'PWM' },
        { from: 'u7', to: 'u2', color: '#c26d35', width: 2.0, bus: 'CLK' }
    ];

    const MILESTONES = [
        { year: '2017', label: 'CBSE 95%', nodeId: 'u7', desc: 'Secondary Education, Bee Line Public School (95%)' },
        { year: '2019', label: 'VHSE 93%', nodeId: 'u7', desc: 'Higher Secondary Education, Rahmaniya VHSE (93%)' },
        { year: '2022', label: 'Revertech', nodeId: 'u3', desc: 'Design Intern at Revertech IT Solutions — 120+ students mentored' },
        { year: '2023', label: 'NIT Calicut', nodeId: 'u7', desc: 'Started M.Tech in Electronics Design & Technology (CGPA 8.04)' },
        { year: '2024', label: 'Tata Elxsi', nodeId: 'u3', desc: 'Project Intern — Flash Bootloader & CAN/UDS diagnostics' },
        { year: '2025', label: 'M.Tech', nodeId: 'u7', desc: 'Completed M.Tech at NIT Calicut (CGPA 8.04)' },
        { year: '2026', label: 'PhD PRISM', nodeId: 'u2', desc: 'Joined PRISM Research Group, BITS Pilani Goa (Jan 2026 – Present)' }
    ];

    const TOUR_STEPS = [
        { nodeId: 'u1', title: 'Core Processor — About Anuvind', body: 'PhD Research Scholar at BITS Pilani, K. K. Birla Goa Campus working on the fabrication of MEMS-based MFC, combining silicon microfabrication with embedded hardware engineering.' },
        { nodeId: 'u2', title: 'PRISM Research Group', body: 'Part of Precision Research in Integrated Sensing & Microsystems (bitsprism.in), led by Dr. Vinaya Kumar K B and Dr. V S N Sitaram Gupta Vangeti.' },
        { nodeId: 'u3', title: 'Automotive Bus — Experience', body: 'At Tata Elxsi, built a Flash Bootloader with real-time debugging and CAN/UDS diagnostics. Previously mentored 120+ students in embedded systems at Revertech.' },
        { nodeId: 'u4', title: 'GitHub Hub — Live Links & Downloads', body: 'Central summary of all 7 open-source GitHub repositories with live web links (fresherpulse.ai), official release bundles (Citavex-v1.0.zip), and one-click ZIP downloads.' },
        { nodeId: 'u5', title: 'Projects Array', body: 'Nine engineering & AI projects across offline research tooling (Citavex), career ATS AI (fresherpulse.ai), local Whisper notes (NoteLocal), embedded IoT, medical automation, assistive technology, and robotics — 7 live on GitHub and 2 private builds available on request.' },
        { nodeId: 'u8', title: 'External I/O — Connect', body: 'Reach out for research collaborations, fellowships, or hardware engineering projects via email, LinkedIn, GitHub, or PRISM.' }
    ];

    const TICKER_ITEMS = [
        { tag: 'PRISM LAB', msg: 'Fabrication of MEMS-based MFC · BITS Pilani Goa' },
        { tag: 'CITAVEX', msg: 'Offline-first reference manager & local AI copilot · github.com/HuvDy/Citavex' },
        { tag: 'FRESHERPULSE', msg: 'Free client-side ATS score checker · huvdy.github.io/resume_checker' },
        { tag: 'NOTELOCAL', msg: 'Free local AI video-to-text package live at github.com/HuvDy/NoteLocal' },
        { tag: 'ESP32 FOTA', msg: 'Open-source OTA firmware live at github.com/HuvDy/FOTA_ESP' },
        { tag: 'AUTOMOTIVE', msg: 'Flash Bootloader & CAN / UDS · Tata Elxsi (2024)' },
        { tag: 'MENTORING', msg: '120+ students trained in embedded hardware & IoT' }
    ];

    // ---------------------------------------------------------
    // 2. Web Audio Lab Synth (subtle, zero external assets)
    // ---------------------------------------------------------
    let audioCtx = null;
    let soundOn = false;
    let humGain = null;

    function playClickTone(freq = 640, dur = 0.045) {
        if (!soundOn) return;
        try {
            if (!audioCtx) return;
            const osc = audioCtx.createOscillator();
            const g = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            g.gain.setValueAtTime(0.03, audioCtx.currentTime);
            g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
            osc.connect(g);
            g.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + dur);
        } catch {
            // Audio unavailable
        }
    }

    function setSound(enabled) {
        soundOn = enabled;
        const btn = document.getElementById('soundToggleBtn');
        const label = document.getElementById('soundLabel');
        if (btn) btn.setAttribute('aria-pressed', String(enabled));
        if (label) label.textContent = enabled ? 'Lab audio' : 'Sound off';

        if (enabled) {
            try {
                if (!audioCtx) {
                    const AC = window.AudioContext || window.webkitAudioContext;
                    audioCtx = new AC();
                    const hum = audioCtx.createOscillator();
                    humGain = audioCtx.createGain();
                    hum.type = 'triangle';
                    hum.frequency.value = 58;
                    humGain.gain.value = 0.008;
                    hum.connect(humGain);
                    humGain.connect(audioCtx.destination);
                    hum.start();
                } else {
                    audioCtx.resume();
                    if (humGain) humGain.gain.setTargetAtTime(0.008, audioCtx.currentTime, 0.15);
                }
                playClickTone(760, 0.06);
            } catch {
                showToast('Web Audio is blocked by this browser.');
            }
        } else if (humGain && audioCtx) {
            humGain.gain.setTargetAtTime(0.0, audioCtx.currentTime, 0.12);
        }
    }

    // ---------------------------------------------------------
    // 3. Build Decorative SMD Passives & Vias (Deterministic)
    // ---------------------------------------------------------
    const passives = [];
    for (let i = 0; i < 42; i++) {
        const px = 140 + ((i * 293) % (BOARD_W - 280));
        const py = 90 + ((i * 179) % (BOARD_H - 180));
        const hitNode = NODES.some((n) => px > n.x - 45 && px < n.x + n.w + 45 && py > n.y - 45 && py < n.y + n.h + 45);
        if (!hitNode) {
            passives.push({
                x: px,
                y: py,
                horiz: i % 2 === 0,
                kind: i % 3 === 0 ? 'cap' : 'res',
                ref: (i % 3 === 0 ? 'C' : 'R') + (101 + i)
            });
        }
    }

    const vias = [];
    for (let i = 0; i < 64; i++) {
        const vx = 110 + ((i * 347) % (BOARD_W - 220));
        const vy = 70 + ((i * 211) % (BOARD_H - 140));
        const hitNode = NODES.some((n) => vx > n.x - 20 && vx < n.x + n.w + 20 && vy > n.y - 20 && vy < n.y + n.h + 20);
        if (!hitNode) vias.push({ x: vx, y: vy });
    }

    // Compute mitered Manhattan path between two node centers
    function buildRoutePoints(a, b) {
        const ax = a.x + a.w / 2;
        const ay = a.y + a.h / 2;
        const bx = b.x + b.w / 2;
        const by = b.y + b.h / 2;
        const dx = bx - ax;
        const dy = by - ay;
        if (Math.abs(dx) > Math.abs(dy)) {
            const jog = Math.min(Math.abs(dy), Math.abs(dx) * 0.35);
            const mx1 = ax + Math.sign(dx) * (Math.abs(dx) * 0.45 - jog * 0.5);
            const mx2 = mx1 + Math.sign(dx) * jog;
            return [{ x: ax, y: ay }, { x: mx1, y: ay }, { x: mx2, y: by }, { x: bx, y: by }];
        }
        const jog = Math.min(Math.abs(dx), Math.abs(dy) * 0.35);
        const my1 = ay + Math.sign(dy) * (Math.abs(dy) * 0.45 - jog * 0.5);
        const my2 = my1 + Math.sign(dy) * jog;
        return [{ x: ax, y: ay }, { x: ax, y: my1 }, { x: bx, y: my2 }, { x: bx, y: by }];
    }

    const routes = TRACES.map((tr) => {
        const pts = buildRoutePoints(NODE_MAP[tr.from], NODE_MAP[tr.to]);
        let total = 0;
        const segs = [];
        for (let i = 0; i < pts.length - 1; i++) {
            const len = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
            segs.push({ x1: pts[i].x, y1: pts[i].y, x2: pts[i + 1].x, y2: pts[i + 1].y, len, start: total });
            total += len;
        }
        return { ...tr, pts, segs, total };
    });

    function pointOnRoute(route, t) {
        const dist = t * route.total;
        for (let i = 0; i < route.segs.length; i++) {
            const s = route.segs[i];
            if (dist <= s.start + s.len || i === route.segs.length - 1) {
                const f = s.len ? Math.max(0, Math.min(1, (dist - s.start) / s.len)) : 0;
                return { x: s.x1 + (s.x2 - s.x1) * f, y: s.y1 + (s.y2 - s.y1) * f };
            }
        }
        return route.pts[0];
    }

    // Signal packets traveling along bus traces
    const packets = [];
    routes.forEach((route, idx) => {
        packets.push({ route, t: (idx * 0.23) % 1, speed: 0.14 + (idx % 4) * 0.04, dir: 1 });
        if (idx % 2 === 0) {
            packets.push({ route, t: (idx * 0.51 + 0.5) % 1, speed: 0.12 + (idx % 3) * 0.035, dir: -1 });
        }
    });

    // ---------------------------------------------------------
    // 4. Theme Palette + PCB Canvas Camera & Rendering Loop
    // ---------------------------------------------------------
    const PCB_THEMES = {
        dark: {
            board: '#091218',
            boardStroke: 'rgba(229, 169, 60, 0.24)',
            holeBg: '#040709',
            holeRing: '#e5a93c',
            holeGlow: 'rgba(229, 169, 60, 0.18)',
            grid: 'rgba(148, 179, 204, 0.055)',
            silk: 'rgba(232, 238, 245, 0.26)',
            silkDim: 'rgba(232, 238, 245, 0.18)',
            cap: '#3d3020',
            res: '#1b2630',
            padGold: 'rgba(229, 169, 60, 0.55)',
            traceIdle: 'rgba(180, 118, 62, 0.3)',
            traceDiff: 'rgba(120, 145, 168, 0.14)',
            traceDiffLit: 'rgba(255, 255, 255, 0.22)',
            busLabel: 'rgba(232, 238, 245, 0.36)',
            pinIdle: 'rgba(229, 169, 60, 0.58)',
            pinLit: '#f3c66a',
            chipTop: '#0f1820',
            chipTopHover: '#131f2a',
            chipTopActive: '#15222e',
            chipBot: '#090f15',
            chipStroke: 'rgba(255, 255, 255, 0.16)',
            chipStrokeHover: 'rgba(255, 255, 255, 0.48)',
            chipBevel: 'rgba(255, 255, 255, 0.06)',
            dimple: 'rgba(255, 255, 255, 0.25)',
            label: '#f1f5f9',
            subLabel: '#8fa3b8',
            pktCore: '#ffffff'
        },
        light: {
            board: '#f8fafc',
            boardStroke: 'rgba(180, 83, 9, 0.35)',
            holeBg: '#cbd5e1',
            holeRing: '#b45309',
            holeGlow: 'rgba(180, 83, 9, 0.14)',
            grid: 'rgba(15, 29, 54, 0.065)',
            silk: 'rgba(15, 29, 54, 0.48)',
            silkDim: 'rgba(15, 29, 54, 0.3)',
            cap: '#c4a482',
            res: '#475569',
            padGold: 'rgba(180, 83, 9, 0.5)',
            traceIdle: 'rgba(154, 74, 26, 0.24)',
            traceDiff: 'rgba(15, 29, 54, 0.1)',
            traceDiffLit: 'rgba(15, 29, 54, 0.24)',
            busLabel: 'rgba(15, 29, 54, 0.5)',
            pinIdle: 'rgba(180, 83, 9, 0.48)',
            pinLit: '#b45309',
            chipTop: '#ffffff',
            chipTopHover: '#f1f5f9',
            chipTopActive: '#eff6ff',
            chipBot: '#e8eef5',
            chipStroke: 'rgba(15, 29, 54, 0.22)',
            chipStrokeHover: 'rgba(15, 29, 54, 0.55)',
            chipBevel: 'rgba(15, 29, 54, 0.08)',
            dimple: 'rgba(15, 29, 54, 0.25)',
            label: '#0f1d36',
            subLabel: '#475569',
            pktCore: '#0f1d36'
        }
    };

    let currentTheme = 'dark';
    try {
        const saved = localStorage.getItem('portfolio_theme');
        if (saved === 'light' || saved === 'dark') currentTheme = saved;
    } catch {
        // Ignore storage errors
    }

    function applyTheme(theme) {
        currentTheme = theme === 'light' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', currentTheme);
        const btn = document.getElementById('themeToggleBtn');
        const lbl = document.getElementById('themeLabel');
        if (btn) {
            btn.setAttribute('aria-pressed', String(currentTheme === 'light'));
            btn.setAttribute('aria-label', currentTheme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
        }
        if (lbl) lbl.textContent = currentTheme === 'light' ? 'Dark' : 'Light';
        try {
            localStorage.setItem('portfolio_theme', currentTheme);
        } catch {
            // Ignore storage errors
        }
    }

    const canvas = document.getElementById('pcbCanvas');
    const ctx = canvas.getContext('2d');
    const layers = { pulses: true, traces: true, silkscreen: true, passives: true, grid: true };

    const cam = {
        x: BOARD_W / 2,
        y: BOARD_H / 2,
        zoom: 0.62,
        tx: BOARD_W / 2,
        ty: BOARD_H / 2,
        tz: 0.62
    };

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let hoveredNodeId = null;
    let activeNodeId = null;
    let isDragging = false;
    let dragMoved = false;
    let lastPtr = { x: 0, y: 0 };
    let cursorWorld = { x: BOARD_W / 2, y: BOARD_H / 2 };
    let lastTime = 0;

    function fitZoom() {
        return Math.min(vw / (BOARD_W * 1.12), vh / (BOARD_H * 1.18));
    }

    function resizeCanvas() {
        vw = window.innerWidth;
        vh = window.innerHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(vw * dpr);
        canvas.height = Math.round(vh * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function worldToScreen(wx, wy) {
        return {
            x: (wx - cam.x) * cam.zoom + vw / 2,
            y: (wy - cam.y) * cam.zoom + vh / 2
        };
    }

    function screenToWorld(sx, sy) {
        return {
            x: (sx - vw / 2) / cam.zoom + cam.x,
            y: (sy - vh / 2) / cam.zoom + cam.y
        };
    }

    function hitTestNode(wx, wy) {
        for (let i = NODES.length - 1; i >= 0; i--) {
            const n = NODES[i];
            if (wx >= n.x - 10 && wx <= n.x + n.w + 10 && wy >= n.y - 10 && wy <= n.y + n.h + 10) {
                return n;
            }
        }
        return null;
    }

    function flyToBoard() {
        cam.tx = BOARD_W / 2;
        cam.ty = BOARD_H / 2;
        cam.tz = Math.max(0.36, Math.min(0.72, fitZoom() * 1.02));
    }

    function flyToNode(nodeId, offsetForDrawer = true) {
        const n = NODE_MAP[nodeId];
        if (!n) return;
        const targetZoom = vw < 680 ? 0.72 : vw < 1100 ? 0.85 : 1.02;
        const shiftX = offsetForDrawer && vw >= 960 ? 220 / targetZoom : 0;
        const shiftY = offsetForDrawer && vw < 960 ? 150 / targetZoom : 0;
        cam.tx = n.x + n.w / 2 + shiftX;
        cam.ty = n.y + n.h / 2 + shiftY;
        cam.tz = targetZoom;
    }

    function drawRoundRect(x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
    }

    function render(dt) {
        const T = PCB_THEMES[currentTheme];
        // Smooth camera interpolation
        const ease = prefersReducedMotion ? 1 : 1 - Math.exp(-7 * dt);
        cam.x += (cam.tx - cam.x) * ease;
        cam.y += (cam.ty - cam.y) * ease;
        cam.zoom += (cam.tz - cam.zoom) * ease;

        ctx.clearRect(0, 0, vw, vh);
        ctx.save();
        ctx.translate(vw / 2, vh / 2);
        ctx.scale(cam.zoom, cam.zoom);
        ctx.translate(-cam.x, -cam.y);

        // PCB Outline & Matte Solder Mask Substrate
        drawRoundRect(30, 30, BOARD_W - 60, BOARD_H - 60, 26);
        ctx.fillStyle = T.board;
        ctx.fill();
        ctx.strokeStyle = T.boardStroke;
        ctx.lineWidth = 3;
        ctx.stroke();

        // Corner brass mounting holes
        [[78, 78], [BOARD_W - 78, 78], [78, BOARD_H - 78], [BOARD_W - 78, BOARD_H - 78]].forEach(([hx, hy]) => {
            ctx.beginPath();
            ctx.arc(hx, hy, 20, 0, Math.PI * 2);
            ctx.fillStyle = T.holeGlow;
            ctx.fill();
            ctx.strokeStyle = T.holeRing;
            ctx.lineWidth = 2.5;
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(hx, hy, 10, 0, Math.PI * 2);
            ctx.fillStyle = T.holeBg;
            ctx.fill();
        });

        // Subtle millimeter coordinate grid
        if (layers.grid) {
            ctx.strokeStyle = T.grid;
            ctx.lineWidth = 1;
            ctx.beginPath();
            for (let gx = 80; gx < BOARD_W - 60; gx += 80) {
                ctx.moveTo(gx, 30);
                ctx.lineTo(gx, BOARD_H - 30);
            }
            for (let gy = 80; gy < BOARD_H - 60; gy += 80) {
                ctx.moveTo(30, gy);
                ctx.lineTo(BOARD_W - 30, gy);
            }
            ctx.stroke();
        }

        // Board silkscreen title banner (etched directly into top edge)
        if (layers.silkscreen) {
            ctx.fillStyle = T.silk;
            ctx.font = '500 18px "IBM Plex Mono", monospace';
            ctx.textAlign = 'left';
            ctx.fillText('PCB-AP2026 // ANUVIND P // EMBEDDED & MICROSYSTEMS WORKBENCH', 130, 84);
            ctx.textAlign = 'right';
            ctx.fillText('REV 2.6 · PRISM · BITS PILANI GOA', BOARD_W - 130, 84);
            ctx.textAlign = 'left';
            ctx.fillStyle = T.silkDim;
            ctx.font = '400 14px "IBM Plex Mono", monospace';
            ctx.fillText(currentTheme === 'light' ? 'CERAMIC WHITE MASK / ENIG GOLD / 4-LAYER' : 'ENIG GOLD / MATTE OBSIDIAN MASK / 4-LAYER', 130, BOARD_H - 58);
        }

        // Edge connector gold fingers along bottom right
        for (let f = 0; f < 14; f++) {
            const fx = 1620 + f * 30;
            ctx.fillStyle = T.padGold;
            drawRoundRect(fx, BOARD_H - 70, 16, 36, 3);
            ctx.fill();
        }

        // SMD passives & stitch vias
        if (layers.passives) {
            vias.forEach((v) => {
                ctx.beginPath();
                ctx.arc(v.x, v.y, 4.5, 0, Math.PI * 2);
                ctx.strokeStyle = T.pinIdle;
                ctx.lineWidth = 1.6;
                ctx.stroke();
                ctx.beginPath();
                ctx.arc(v.x, v.y, 1.8, 0, Math.PI * 2);
                ctx.fillStyle = T.holeBg;
                ctx.fill();
            });

            passives.forEach((p) => {
                const pw = p.horiz ? 26 : 12;
                const ph = p.horiz ? 12 : 26;
                ctx.fillStyle = p.kind === 'cap' ? T.cap : T.res;
                ctx.fillRect(p.x - pw / 2, p.y - ph / 2, pw, ph);
                ctx.fillStyle = T.padGold;
                if (p.horiz) {
                    ctx.fillRect(p.x - pw / 2, p.y - ph / 2, 5, ph);
                    ctx.fillRect(p.x + pw / 2 - 5, p.y - ph / 2, 5, ph);
                } else {
                    ctx.fillRect(p.x - pw / 2, p.y - ph / 2, pw, 5);
                    ctx.fillRect(p.x - pw / 2, p.y + ph / 2 - 5, pw, 5);
                }
                if (layers.silkscreen && cam.zoom > 0.65) {
                    ctx.fillStyle = T.silkDim;
                    ctx.font = '10px "IBM Plex Mono", monospace';
                    ctx.fillText(p.ref, p.x - 10, p.y - ph / 2 - 5);
                }
            });
        }

        // Copper Bus Routing
        if (layers.traces) {
            routes.forEach((r) => {
                const isLit = activeNodeId === r.from || activeNodeId === r.to || hoveredNodeId === r.from || hoveredNodeId === r.to;
                ctx.beginPath();
                r.pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
                ctx.strokeStyle = isLit ? r.color : T.traceIdle;
                ctx.lineWidth = isLit ? r.width + 1.8 : r.width;
                ctx.lineJoin = 'round';
                ctx.lineCap = 'round';
                ctx.stroke();

                // Secondary parallel trace for differential bus visual
                ctx.beginPath();
                r.pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x + 8, p.y + 8) : ctx.lineTo(p.x + 8, p.y + 8)));
                ctx.strokeStyle = isLit ? T.traceDiffLit : T.traceDiff;
                ctx.lineWidth = 1.1;
                ctx.stroke();

                if (layers.silkscreen) {
                    const mid = pointOnRoute(r, 0.5);
                    ctx.fillStyle = isLit ? r.color : T.busLabel;
                    ctx.font = '500 11px "IBM Plex Mono", monospace';
                    ctx.textAlign = 'center';
                    ctx.fillText(r.bus, mid.x, mid.y - 8);
                }
            });
        }

        // Animated Signal Pulses
        if (layers.pulses && layers.traces) {
            packets.forEach((pkt) => {
                if (!prefersReducedMotion) {
                    pkt.t += pkt.speed * pkt.dir * dt;
                    if (pkt.t > 1) pkt.t -= 1;
                    if (pkt.t < 0) pkt.t += 1;
                }
                const pt = pointOnRoute(pkt.route, pkt.t);
                const grad = ctx.createRadialGradient(pt.x, pt.y, 1, pt.x, pt.y, 14);
                grad.addColorStop(0, pkt.route.color);
                grad.addColorStop(1, 'rgba(0,0,0,0)');
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(pt.x, pt.y, 14, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = T.pktCore;
                ctx.beginPath();
                ctx.arc(pt.x, pt.y, 2.8, 0, Math.PI * 2);
                ctx.fill();
            });
        }

        // Interactive IC Modules
        const timeSec = performance.now() / 1000;
        NODES.forEach((n) => {
            const isHover = hoveredNodeId === n.id;
            const isActive = activeNodeId === n.id;

            // Gold IC pins along all four sides
            const pinCount = n.pins;
            ctx.fillStyle = isActive || isHover ? T.pinLit : T.pinIdle;
            for (let i = 0; i < pinCount; i++) {
                const fx = n.x + 24 + ((n.w - 48) * i) / (pinCount - 1);
                ctx.fillRect(fx - 4, n.y - 12, 8, 12);
                ctx.fillRect(fx - 4, n.y + n.h, 8, 12);
            }
            const sidePins = Math.max(4, Math.floor(pinCount * 0.65));
            for (let j = 0; j < sidePins; j++) {
                const fy = n.y + 24 + ((n.h - 48) * j) / (sidePins - 1);
                ctx.fillRect(n.x - 12, fy - 4, 12, 8);
                ctx.fillRect(n.x + n.w, fy - 4, 12, 8);
            }

            // PCB meander antenna graphic on ESP32 FOTA module
            if (n.antenna) {
                ctx.strokeStyle = T.pinLit;
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(n.x + 20, n.y);
                ctx.lineTo(n.x + 20, n.y - 26);
                ctx.lineTo(n.x + 42, n.y - 26);
                ctx.lineTo(n.x + 42, n.y - 14);
                ctx.lineTo(n.x + 62, n.y - 14);
                ctx.lineTo(n.x + 62, n.y - 26);
                ctx.lineTo(n.x + 84, n.y - 26);
                ctx.lineTo(n.x + 84, n.y - 14);
                ctx.stroke();
            }

            // Ambient selection glow
            if (isActive || isHover) {
                ctx.save();
                ctx.shadowColor = n.accent;
                ctx.shadowBlur = currentTheme === 'light' ? (isActive ? 22 : 12) : (isActive ? 36 : 22);
                drawRoundRect(n.x, n.y, n.w, n.h, 10);
                ctx.fillStyle = T.chipTopActive;
                ctx.fill();
                ctx.restore();
            }

            // IC package body
            drawRoundRect(n.x, n.y, n.w, n.h, 10);
            const bodyGrad = ctx.createLinearGradient(n.x, n.y, n.x, n.y + n.h);
            bodyGrad.addColorStop(0, isActive ? T.chipTopActive : isHover ? T.chipTopHover : T.chipTop);
            bodyGrad.addColorStop(1, T.chipBot);
            ctx.fillStyle = bodyGrad;
            ctx.fill();
            ctx.strokeStyle = isActive ? n.accent : isHover ? T.chipStrokeHover : T.chipStroke;
            ctx.lineWidth = isActive ? 2.6 : 1.5;
            ctx.stroke();

            // Inner die bevel
            drawRoundRect(n.x + 12, n.y + 12, n.w - 24, n.h - 24, 6);
            ctx.strokeStyle = T.chipBevel;
            ctx.lineWidth = 1;
            ctx.stroke();

            // Pin-1 orientation dimple & status LED
            ctx.beginPath();
            ctx.arc(n.x + 24, n.y + 24, 4.5, 0, Math.PI * 2);
            ctx.fillStyle = T.dimple;
            ctx.fill();

            const ledPulse = 0.55 + 0.45 * Math.sin(timeSec * 3 + n.x * 0.01);
            ctx.beginPath();
            ctx.arc(n.x + n.w - 24, n.y + 24, 4.5, 0, Math.PI * 2);
            ctx.fillStyle = n.accent;
            ctx.globalAlpha = isActive ? 1 : ledPulse;
            ctx.fill();
            ctx.globalAlpha = 1;

            // Header holes inside Contact module
            if (n.header) {
                for (let r = 0; r < 2; r++) {
                    for (let c = 0; c < 4; c++) {
                        ctx.beginPath();
                        ctx.arc(n.x + n.w - 86 + c * 18, n.y + n.h - 32 + r * 14, 3.8, 0, Math.PI * 2);
                        ctx.fillStyle = T.holeBg;
                        ctx.fill();
                        ctx.strokeStyle = T.holeRing;
                        ctx.lineWidth = 1.4;
                        ctx.stroke();
                    }
                }
            }

            // Laser-etched IC markings
            ctx.textAlign = 'left';
            if (layers.silkscreen) {
                ctx.fillStyle = n.accent;
                ctx.font = '600 13px "IBM Plex Mono", monospace';
                ctx.fillText(`${n.ref}  ·  ${n.pkg}`, n.x + 24, n.y + 52);
            }

            ctx.fillStyle = T.label;
            ctx.font = '500 28px "Space Grotesk", sans-serif';
            ctx.fillText(n.label, n.x + 24, n.y + n.h / 2 + 12);

            ctx.fillStyle = T.subLabel;
            ctx.font = '400 13px "IBM Plex Mono", monospace';
            ctx.fillText(n.sub, n.x + 24, n.y + n.h / 2 + 38);
        });

        ctx.restore();
    }

    function animate(ts) {
        if (!lastTime) lastTime = ts;
        const dt = Math.min(0.05, (ts - lastTime) / 1000);
        lastTime = ts;
        render(dt);
        window.requestAnimationFrame(animate);
    }

    // ---------------------------------------------------------
    // 5. Pointer, Drag, Wheel Zoom & Touch Handling
    // ---------------------------------------------------------
    function enterExploreMode() {
        if (document.body.classList.contains('state-landing')) {
            document.body.classList.remove('state-landing');
            document.body.classList.add('state-explore');
            flyToBoard();
            playClickTone(520, 0.08);
        }
    }

    canvas.addEventListener('pointerdown', (e) => {
        isDragging = true;
        dragMoved = false;
        lastPtr = { x: e.clientX, y: e.clientY };
        canvas.classList.add('is-dragging');
        canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener('pointermove', (e) => {
        const w = screenToWorld(e.clientX, e.clientY);
        cursorWorld = w;
        const coordEl = document.getElementById('coordText');
        if (coordEl) {
            const cx = Math.max(0, Math.min(220, w.x / 10)).toFixed(1);
            const cy = Math.max(0, Math.min(132, w.y / 10)).toFixed(1);
            coordEl.textContent = `X ${cx} · Y ${cy} mm`;
        }

        if (isDragging) {
            const dx = e.clientX - lastPtr.x;
            const dy = e.clientY - lastPtr.y;
            if (Math.hypot(dx, dy) > 3) dragMoved = true;
            cam.tx -= dx / cam.zoom;
            cam.ty -= dy / cam.zoom;
            cam.x = cam.tx;
            cam.y = cam.ty;
            lastPtr = { x: e.clientX, y: e.clientY };
            return;
        }

        const hit = hitTestNode(w.x, w.y);
        const nextHover = hit ? hit.id : null;
        if (nextHover !== hoveredNodeId) {
            hoveredNodeId = nextHover;
            canvas.classList.toggle('is-hover-node', Boolean(nextHover));
            if (nextHover) playClickTone(880, 0.025);
        }
    });

    canvas.addEventListener('pointerup', (e) => {
        isDragging = false;
        canvas.classList.remove('is-dragging');
        if (canvas.hasPointerCapture(e.pointerId)) {
            canvas.releasePointerCapture(e.pointerId);
        }
        if (!dragMoved && document.body.classList.contains('state-explore')) {
            const w = screenToWorld(e.clientX, e.clientY);
            const hit = hitTestNode(w.x, w.y);
            if (hit) {
                openNode(hit.id);
            }
        }
    });

    canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.14 : 0.88;
        const newZoom = Math.max(0.32, Math.min(2.2, cam.tz * factor));
        cam.tz = newZoom;
        updateZoomLabel();
    }, { passive: false });

    function updateZoomLabel() {
        const z = document.getElementById('zoomText');
        if (z) z.textContent = `${Math.round((cam.tz / 0.62) * 100)}%`;
    }

    // ---------------------------------------------------------
    // 6. Module Inspector Drawer Renderer
    // ---------------------------------------------------------
    const inspector = document.getElementById('inspectorDrawer');
    const inspectorRef = document.getElementById('inspectorRef');
    const inspectorKind = document.getElementById('inspectorKind');
    const inspectorTitle = document.getElementById('inspectorTitle');
    const inspectorBody = document.getElementById('inspectorBody');

    function updateReadout(node) {
        const ey = document.getElementById('readoutEyebrow');
        const pre = document.getElementById('readoutPrefix');
        const num = document.getElementById('readoutNum');
        if (!ey || !pre || !num) return;
        if (!node) {
            ey.textContent = 'KOZHIKODE · GOA · BOARD ACTIVE';
            pre.textContent = 'NODE';
            num.textContent = 'ALL';
        } else {
            ey.textContent = node.eyebrow;
            pre.textContent = node.prefix;
            num.textContent = node.readout;
        }
    }

    let currentProjectFilter = 'all';

    function renderProjectCards(filter) {
        const list = PROJECTS.filter((p) => filter === 'all' || p.cat.split(' ').includes(filter));
        return list.map((p) => {
            const badgeClass =
                p.repoStatus === 'live' ? 'status-badge--live'
                : p.repoStatus === 'scaffold' ? 'status-badge--scaffold'
                : 'status-badge--request';
            const badgeText =
                p.repoStatus === 'live' ? 'Live Repo'
                : p.repoStatus === 'scaffold' ? `${p.version || 'v2'} Ready`
                : 'On Request';

            const actionParts = [];
            if (p.liveUrl) actionParts.push(`<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="ins-pill-btn ins-pill-btn--live">${p.liveLabel || 'Live'}</a>`);
            if (p.repoUrl) actionParts.push(`<a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="ins-pill-btn">GitHub</a>`);
            if (p.downloadUrl) actionParts.push(`<a href="${p.downloadUrl}" target="_blank" rel="noopener noreferrer" class="ins-pill-btn ins-pill-btn--dl">${p.downloadLabel || 'Download .zip'}</a>`);
            const linkHtml = actionParts.length
                ? `<div class="ins-card-actions">${actionParts.join('')}</div>`
                : `<span style="font-size:0.78rem;color:var(--text-muted);">${p.repoLabel}</span>`;

            return `
                <article class="ins-card">
                    <div class="ins-card-top">
                        <span class="ins-card-sub">${p.domain}</span>
                        <span class="status-badge ${badgeClass}">${badgeText}</span>
                    </div>
                    <h3>${p.title}</h3>
                    <p>${p.summary}</p>
                    <ul class="ins-tags">${p.tags.map((t) => `<li>${t}</li>`).join('')}</ul>
                    <div>${linkHtml}</div>
                </article>
            `;
        }).join('');
    }

    function buildInspectorHtml(nodeId) {
        switch (nodeId) {
            case 'u1':
                return `
                    <p>PhD Research Scholar at BITS Pilani, K. K. Birla Goa Campus, working under Dr. Vinaya Kumar K B in the PRISM Research Group on the <strong>fabrication of MEMS-based MFC</strong>.</p>
                    <p>Before starting my doctorate, I completed an M.Tech in Electronics Design and Technology at NIT Calicut (CGPA 8.04) and gained industry experience at Tata Elxsi, Trivandrum, building Flash Bootloaders and automotive CAN/UDS diagnostics. I have also mentored 120+ students in embedded hardware through workshops and IEEE leadership roles.</p>
                    <dl class="ins-kv">
                        <div><dt>Doctoral Focus</dt><dd>Fabrication of MEMS-based MFC</dd></div>
                        <div><dt>Institution</dt><dd>BITS Pilani, K. K. Birla Goa</dd></div>
                        <div><dt>Research Group</dt><dd><a class="ins-link" href="https://bitsprism.in/" target="_blank" rel="noopener noreferrer">PRISM (bitsprism.in)</a></dd></div>
                        <div><dt>Mentored</dt><dd>120+ students</dd></div>
                    </dl>
                    <div class="ins-actions">
                        <button type="button" class="hud-btn hud-btn--gold hud-btn--sm" data-nav="u2">Inspect PRISM lab</button>
                        <button type="button" class="hud-btn hud-btn--ghost hud-btn--sm" data-nav="u5">Open projects</button>
                    </div>
                `;
            case 'u2':
                return `
                    <p><strong>Precision Research in Integrated Sensing &amp; Microsystems</strong> &mdash; an interdisciplinary group in the Dept. of Electrical &amp; Electronics Engineering, BITS Pilani, K. K. Birla Goa Campus.</p>
                    <p>The group brings together electrical engineering, mechanical engineering, physics, chemistry, and biology across MEMS, printed and flexible electronics, wearable health devices, gas and environmental sensing, and microfluidic systems.</p>
                    <dl class="ins-kv">
                        <div><dt>Group Leads</dt><dd>Dr. Vinaya Kumar K B &amp; Dr. V S N Sitaram Gupta Vangeti</dd></div>
                        <div><dt>My Supervisor</dt><dd>Dr. Vinaya Kumar K B</dd></div>
                        <div><dt>My Focus</dt><dd>Fabrication of MEMS-based MFC</dd></div>
                        <div><dt>Ethos</dt><dd>Fabricate &middot; Sense &middot; Integrate</dd></div>
                    </dl>
                    <div class="ins-actions">
                        <a href="https://bitsprism.in/" target="_blank" rel="noopener noreferrer" class="hud-btn hud-btn--gold hud-btn--sm">Visit bitsprism.in</a>
                        <a href="https://bitsprism.in/#people" target="_blank" rel="noopener noreferrer" class="hud-btn hud-btn--ghost hud-btn--sm">Meet the group</a>
                    </div>
                `;
            case 'u3':
                return `
                    <article class="ins-card">
                        <div class="ins-card-top">
                            <span class="ins-card-sub">May 2024 &ndash; Nov 2024</span>
                            <span class="status-badge status-badge--live">Automotive</span>
                        </div>
                        <h3>Project Intern &middot; Tata Elxsi</h3>
                        <p style="font-size:0.82rem;color:#78889c;">Trivandrum, India</p>
                        <ul class="ins-list">
                            <li>Developed a Flash Bootloader with real-time debugging, improving ECU startup performance.</li>
                            <li>Implemented CAN communication and integrated the UDS protocol for automotive diagnostics.</li>
                            <li>Ensured compliance with industry standards for automotive embedded systems.</li>
                        </ul>
                    </article>
                    <article class="ins-card">
                        <div class="ins-card-top">
                            <span class="ins-card-sub">2022 &ndash; 2023</span>
                            <span class="status-badge status-badge--scaffold">Embedded</span>
                        </div>
                        <h3>Design Intern &middot; Revertech IT Solutions</h3>
                        <p style="font-size:0.82rem;color:#78889c;">Kochi, India</p>
                        <ul class="ins-list">
                            <li>Led multiple workshops mentoring 120+ students in embedded system development.</li>
                            <li>Spearheaded hardware and software design for IoT-based projects.</li>
                            <li>Managed cross-functional teams and project deliverables.</li>
                        </ul>
                    </article>
                `;
            case 'u4': {
                const liveRepos = PROJECTS.filter((p) => p.repoStatus === 'live');
                const repoRows = liveRepos.map((p) => {
                    const btns = [];
                    if (p.liveUrl) btns.push(`<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="ins-pill-btn ins-pill-btn--live">${p.liveLabel || 'Live'}</a>`);
                    btns.push(`<a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="ins-pill-btn">Repo</a>`);
                    if (p.downloadUrl) btns.push(`<a href="${p.downloadUrl}" target="_blank" rel="noopener noreferrer" class="ins-pill-btn ins-pill-btn--dl">${p.downloadLabel || 'ZIP'}</a>`);
                    return `
                        <article class="ins-card">
                            <div class="ins-card-top">
                                <span class="ins-card-sub">${p.lang || p.domain}</span>
                                <span class="status-badge status-badge--live">${p.version || 'Live'}</span>
                            </div>
                            <h3>${p.title}</h3>
                            <p style="font-size:0.84rem;">${p.summary}</p>
                            <div class="ins-card-actions">${btns.join('')}</div>
                        </article>
                    `;
                }).join('');
                return `
                    <p>Summary of all <strong>${liveRepos.length} public open-source repositories</strong> on <a href="https://github.com/HuvDy" target="_blank" rel="noopener noreferrer" class="ins-link">github.com/HuvDy</a> with direct live links and downloadable packages/source ZIPs.</p>
                    <div class="hub-stats">
                        <div class="hub-stat"><strong>${liveRepos.length}</strong><span>Public Repos</span></div>
                        <div class="hub-stat"><strong>1</strong><span>Live Web App</span></div>
                        <div class="hub-stat"><strong>1</strong><span>Release ZIP</span></div>
                        <div class="hub-stat"><strong>${liveRepos.length}</strong><span>Downloads</span></div>
                    </div>
                    <div style="display:flex;flex-direction:column;gap:12px;">${repoRows}</div>
                    <div class="ins-actions">
                        <a href="https://github.com/HuvDy?tab=repositories" target="_blank" rel="noopener noreferrer" class="hud-btn hud-btn--gold hud-btn--sm">View All on GitHub</a>
                        <button type="button" class="hud-btn hud-btn--ghost hud-btn--sm" data-nav="u5">Filterable Array (9)</button>
                    </div>
                `;
            }
            case 'u5':
                return `
                    <p>Seven open-source repositories are live on GitHub with installable packages, live web apps, firmware, CAD, tests, documentation, and CI workflows. <strong>Low-Cost Kirby-Bauer Machine</strong> and <strong>GHBOT</strong> are private &mdash; details available upon request.</p>
                    <div class="ins-filter-row" role="group" aria-label="Filter projects">
                        <button type="button" class="ins-filter-btn ${currentProjectFilter === 'all' ? 'is-active' : ''}" data-pfilter="all">All (9)</button>
                        <button type="button" class="ins-filter-btn ${currentProjectFilter === 'embedded' ? 'is-active' : ''}" data-pfilter="embedded">Embedded</button>
                        <button type="button" class="ins-filter-btn ${currentProjectFilter === 'ai-medical' ? 'is-active' : ''}" data-pfilter="ai-medical">AI / Medical</button>
                        <button type="button" class="ins-filter-btn ${currentProjectFilter === 'control' ? 'is-active' : ''}" data-pfilter="control">Control</button>
                    </div>
                    <div id="insProjectsList" style="display:flex;flex-direction:column;gap:12px;">
                        ${renderProjectCards(currentProjectFilter)}
                    </div>
                `;
            case 'u6':
                return `
                    <div class="ins-card">
                        <span class="ins-card-sub">Programming Languages</span>
                        <ul class="ins-tags"><li>Verilog</li><li>Embedded C</li><li>C</li><li>C++</li><li>Python</li><li>MATLAB</li></ul>
                    </div>
                    <div class="ins-card">
                        <span class="ins-card-sub">EDA &amp; Simulation Tools</span>
                        <ul class="ins-tags"><li>Cadence Virtuoso</li><li>Xilinx Vivado</li><li>STM32CubeIDE</li><li>Keil</li><li>Ansys</li><li>Proteus</li><li>Vector CANoe</li></ul>
                    </div>
                    <div class="ins-card">
                        <span class="ins-card-sub">Hardware Platforms</span>
                        <ul class="ins-tags"><li>ARM Cortex</li><li>STM32</li><li>ESP32</li><li>Arduino</li><li>Raspberry Pi</li><li>S32K3X4EVB-Q172</li></ul>
                    </div>
                    <div class="ins-card">
                        <span class="ins-card-sub">Core Concepts</span>
                        <ul class="ins-tags"><li>Firmware Development</li><li>OTA / FOTA Updates</li><li>RTOS</li><li>Automotive Diagnostics</li><li>SPI / I2C</li><li>UDS Protocol</li><li>VLSI Design</li></ul>
                    </div>
                `;
            case 'u7':
                return `
                    <dl class="ins-kv">
                        <div><dt>Jan 2026 &ndash; Now</dt><dd><strong>PhD, Fabrication of MEMS-based MFC</strong><br>BITS Pilani, Goa &middot; PRISM</dd></div>
                        <div><dt>2023 &ndash; 2025</dt><dd><strong>M.Tech, Electronics Design &amp; Tech</strong><br>NIT Calicut &middot; CGPA 8.04</dd></div>
                        <div><dt>2019 &ndash; 2023</dt><dd><strong>B.Tech, ECE</strong><br>M Dasan Institute of Tech &middot; CGPA 7.38</dd></div>
                        <div><dt>2017 &ndash; 2019</dt><dd><strong>Higher Secondary</strong><br>Rahmaniya VHSE &middot; 93%</dd></div>
                        <div><dt>2017</dt><dd><strong>Secondary (CBSE)</strong><br>Bee Line Public School &middot; 95%</dd></div>
                    </dl>
                `;
            case 'u8':
                return `
                    <p>Open to research collaborations, fellowships, and hardware engineering projects across MEMS-based MFC fabrication and embedded systems.</p>
                    <dl class="ins-kv">
                        <div><dt>Email</dt><dd><a class="ins-link" href="mailto:anuvindsasi10@gmail.com">anuvindsasi10@gmail.com</a> <button type="button" class="ins-filter-btn" id="copyEmailBtn" style="margin-left:6px;">Copy</button></dd></div>
                        <div><dt>Team</dt><dd><a class="ins-link" href="https://bitsprism.in/" target="_blank" rel="noopener noreferrer">bitsprism.in</a></dd></div>
                        <div><dt>GitHub</dt><dd><a class="ins-link" href="https://github.com/HuvDy" target="_blank" rel="noopener noreferrer">github.com/HuvDy</a></dd></div>
                        <div><dt>LinkedIn</dt><dd><a class="ins-link" href="https://www.linkedin.com/in/anuvind10/" target="_blank" rel="noopener noreferrer">linkedin.com/in/anuvind10</a></dd></div>
                        <div><dt>Location</dt><dd>Kozhikode, Kerala, India</dd></div>
                    </dl>
                    <form class="ins-form" id="contactForm" novalidate>
                        <label>Name<input type="text" id="cName" class="ins-input" placeholder="Your name" required></label>
                        <label>Email<input type="email" id="cEmail" class="ins-input" placeholder="you@example.com" required></label>
                        <label>Subject<input type="text" id="cSubject" class="ins-input" placeholder="Collaboration or project inquiry" required></label>
                        <label>Message<textarea id="cMsg" class="ins-input" rows="3" placeholder="Write your message" required></textarea></label>
                        <button type="submit" class="hud-btn hud-btn--gold hud-btn--full">Open email draft</button>
                        <span class="ins-form-note" id="cStatus">Opens your default email client addressed to anuvindsasi10@gmail.com.</span>
                    </form>
                `;
            default:
                return '';
        }
    }

    function wireInspectorEvents(nodeId) {
        inspectorBody.querySelectorAll('[data-nav]').forEach((b) => {
            b.addEventListener('click', () => openNode(b.dataset.nav));
        });

        // Project filter buttons inside U5
        inspectorBody.querySelectorAll('[data-pfilter]').forEach((btn) => {
            btn.addEventListener('click', () => {
                currentProjectFilter = btn.dataset.pfilter;
                inspectorBody.querySelectorAll('[data-pfilter]').forEach((x) => x.classList.toggle('is-active', x === btn));
                const listEl = document.getElementById('insProjectsList');
                if (listEl) listEl.innerHTML = renderProjectCards(currentProjectFilter);
            });
        });

        // OTA upload preview simulation inside U4
        const otaBtn = document.getElementById('otaSimBtn');
        if (otaBtn) {
            otaBtn.addEventListener('click', () => {
                const bar = document.getElementById('otaSimBar');
                const lbl = document.getElementById('otaSimLabel');
                if (!bar || !lbl) return;
                otaBtn.disabled = true;
                let pct = 0;
                const iv = setInterval(() => {
                    pct += 8;
                    if (pct >= 100) {
                        bar.style.width = '100%';
                        lbl.textContent = 'OTA VERIFIED · REBOOT COMPLETE';
                        otaBtn.textContent = 'Replay OTA';
                        otaBtn.disabled = false;
                        playClickTone(980, 0.09);
                        clearInterval(iv);
                    } else {
                        bar.style.width = `${pct}%`;
                        lbl.textContent = `FLASHING firmware.bin · ${pct}%`;
                    }
                }, 90);
            });
        }

        // Copy email inside U8
        const copyBtn = document.getElementById('copyEmailBtn');
        if (copyBtn) {
            copyBtn.addEventListener('click', async () => {
                try {
                    await navigator.clipboard.writeText('anuvindsasi10@gmail.com');
                    copyBtn.textContent = 'Copied';
                    showToast('Copied anuvindsasi10@gmail.com');
                    setTimeout(() => { copyBtn.textContent = 'Copy'; }, 2000);
                } catch {
                    showToast('Copy manually: anuvindsasi10@gmail.com');
                }
            });
        }

        // Mailto contact form
        const form = document.getElementById('contactForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const name = document.getElementById('cName');
                const email = document.getElementById('cEmail');
                const subj = document.getElementById('cSubject');
                const msg = document.getElementById('cMsg');
                const status = document.getElementById('cStatus');
                const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());

                let bad = null;
                [[name, name.value.trim()], [email, emailOk], [subj, subj.value.trim()], [msg, msg.value.trim()]].forEach(([el, ok]) => {
                    el.setAttribute('aria-invalid', String(!ok));
                    if (!ok && !bad) bad = el;
                });
                if (bad) {
                    status.textContent = 'Please complete all fields with a valid email.';
                    bad.focus();
                    return;
                }
                const body = `Name: ${name.value.trim()}\nEmail: ${email.value.trim()}\n\n${msg.value.trim()}`;
                window.location.href = `mailto:anuvindsasi10@gmail.com?subject=${encodeURIComponent(subj.value.trim())}&body=${encodeURIComponent(body)}`;
                status.textContent = 'Opened email draft in your default mail app.';
                showToast('Opening email draft...');
            });
        }
    }

    function openNode(nodeId, updateHash = true) {
        const node = NODE_MAP[nodeId];
        if (!node) return;
        enterExploreMode();
        activeNodeId = nodeId;
        inspectorRef.textContent = node.ref;
        inspectorKind.textContent = node.pkg;
        inspectorTitle.textContent = node.label;
        inspectorBody.innerHTML = buildInspectorHtml(nodeId);
        wireInspectorEvents(nodeId);
        inspector.hidden = false;
        updateReadout(node);
        flyToNode(nodeId, true);
        updateZoomLabel();
        playClickTone(620, 0.055);
        if (updateHash) {
            history.replaceState(null, '', `#node=${nodeId}`);
        }
    }

    function closeInspector() {
        activeNodeId = null;
        inspector.hidden = true;
        updateReadout(null);
        history.replaceState(null, '', '#');
    }

    // ---------------------------------------------------------
    // 7. Guided Tour & Scrubbable Timeline
    // ---------------------------------------------------------
    const tourCard = document.getElementById('tourCard');
    let tourIdx = -1;

    function showTourStep(idx) {
        tourIdx = (idx + TOUR_STEPS.length) % TOUR_STEPS.length;
        const step = TOUR_STEPS[tourIdx];
        document.getElementById('tourStepMeta').textContent = `BOARD TOUR · ${tourIdx + 1}/${TOUR_STEPS.length}`;
        document.getElementById('tourTitle').textContent = step.title;
        document.getElementById('tourBody').textContent = step.body;
        tourCard.hidden = false;
        openNode(step.nodeId);
    }

    function exitTour() {
        tourIdx = -1;
        tourCard.hidden = true;
    }

    // Build bottom timeline ticks
    const ticksWrap = document.getElementById('timelineTicks');
    const slider = document.getElementById('timelineSlider');
    MILESTONES.forEach((m, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'timeline-tick' + (i === MILESTONES.length - 1 ? ' is-active' : '');
        btn.textContent = `${m.year}`;
        btn.title = m.desc;
        btn.addEventListener('click', () => {
            slider.value = String(i);
            selectMilestone(i);
        });
        ticksWrap.appendChild(btn);
    });

    function selectMilestone(i) {
        const m = MILESTONES[i];
        if (!m) return;
        ticksWrap.querySelectorAll('.timeline-tick').forEach((t, idx) => t.classList.toggle('is-active', idx === i));
        openNode(m.nodeId);
        showToast(`${m.year} · ${m.desc}`);
    }

    slider.addEventListener('input', () => selectMilestone(parseInt(slider.value, 10)));

    let playTimer = null;
    const playBtn = document.getElementById('playJourneyBtn');
    playBtn.addEventListener('click', () => {
        if (playTimer) {
            clearInterval(playTimer);
            playTimer = null;
            playBtn.setAttribute('aria-pressed', 'false');
            return;
        }
        playBtn.setAttribute('aria-pressed', 'true');
        let idx = 0;
        slider.value = '0';
        selectMilestone(0);
        playTimer = setInterval(() => {
            idx++;
            if (idx >= MILESTONES.length) {
                clearInterval(playTimer);
                playTimer = null;
                playBtn.setAttribute('aria-pressed', 'false');
                return;
            }
            slider.value = String(idx);
            selectMilestone(idx);
        }, 2800);
    });

    // ---------------------------------------------------------
    // 8. Controls, Theme, Popovers, Clock, Ticker & Toast
    // ---------------------------------------------------------
    const toast = document.getElementById('toast');
    let toastTimer = null;
    function showToast(msg) {
        toast.textContent = msg;
        toast.hidden = false;
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => { toast.hidden = true; }, 3200);
    }

    // Live IST Clock
    function tickClock() {
        const el = document.getElementById('liveClock');
        if (!el) return;
        try {
            const fmt = new Intl.DateTimeFormat('en-IN', {
                timeZone: 'Asia/Kolkata',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false
            });
            el.textContent = `IST ${fmt.format(new Date())}`;
        } catch {
            el.textContent = 'IST LIVE';
        }
    }
    tickClock();
    setInterval(tickClock, 1000);

    // Rotating top-right ticker
    let tickerIdx = 0;
    setInterval(() => {
        tickerIdx = (tickerIdx + 1) % TICKER_ITEMS.length;
        const item = TICKER_ITEMS[tickerIdx];
        const tag = document.getElementById('tickerTag');
        const msg = document.getElementById('tickerMsg');
        if (tag) tag.textContent = item.tag;
        if (msg) msg.textContent = item.msg;
    }, 4500);

    // Landing & Mode buttons
    document.getElementById('enterBoardBtn').addEventListener('click', enterExploreMode);
    document.getElementById('startTourFromLandingBtn').addEventListener('click', () => {
        enterExploreMode();
        showTourStep(0);
    });
    document.getElementById('plainFromLandingBtn').addEventListener('click', () => {
        document.getElementById('plainModal').hidden = false;
    });
    document.getElementById('plainViewBtn').addEventListener('click', () => {
        document.getElementById('plainModal').hidden = false;
    });
    document.getElementById('plainCloseBtn').addEventListener('click', () => {
        document.getElementById('plainModal').hidden = true;
    });
    document.getElementById('printBtn').addEventListener('click', () => window.print());

    document.getElementById('modeBoardBtn').addEventListener('click', () => {
        document.getElementById('plainModal').hidden = true;
        document.getElementById('modeBoardBtn').classList.add('is-active');
        document.getElementById('plainViewBtn').classList.remove('is-active');
    });
    document.getElementById('themeToggleBtn').addEventListener('click', () => {
        applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
        playClickTone(currentTheme === 'light' ? 780 : 540, 0.04);
    });

    document.getElementById('brandHomeBtn').addEventListener('click', () => {
        closeInspector();
        exitTour();
        flyToBoard();
        updateZoomLabel();
    });
    document.getElementById('soundToggleBtn').addEventListener('click', () => setSound(!soundOn));
    document.getElementById('quickContactBtn').addEventListener('click', () => openNode('u8'));
    document.getElementById('inspectorCloseBtn').addEventListener('click', closeInspector);

    // Left rail
    document.getElementById('tourToggleBtn').addEventListener('click', () => {
        if (tourCard.hidden) showTourStep(0);
        else exitTour();
    });
    document.getElementById('tourCloseBtn').addEventListener('click', exitTour);
    document.getElementById('tourPrevBtn').addEventListener('click', () => showTourStep(tourIdx - 1));
    document.getElementById('tourNextBtn').addEventListener('click', () => showTourStep(tourIdx + 1));

    const layersPop = document.getElementById('layersPopover');
    const layersBtn = document.getElementById('layersToggleBtn');
    layersBtn.addEventListener('click', () => {
        const open = layersPop.hidden;
        layersPop.hidden = !open;
        layersBtn.setAttribute('aria-expanded', String(open));
    });
    document.getElementById('layersCloseBtn').addEventListener('click', () => {
        layersPop.hidden = true;
        layersBtn.setAttribute('aria-expanded', 'false');
    });
    layersPop.querySelectorAll('input[data-layer]').forEach((cb) => {
        cb.addEventListener('change', () => { layers[cb.dataset.layer] = cb.checked; });
    });

    document.querySelectorAll('[data-jump]').forEach((b) => {
        b.addEventListener('click', () => openNode(b.dataset.jump));
    });

    document.getElementById('shareViewBtn').addEventListener('click', async () => {
        const url = window.location.href;
        try {
            await navigator.clipboard.writeText(url);
            showToast('Link to current board view copied.');
        } catch {
            showToast('Copy URL from your address bar to share.');
        }
    });

    // Right camera rail
    document.getElementById('zoomInBtn').addEventListener('click', () => {
        cam.tz = Math.min(2.2, cam.tz * 1.25);
        updateZoomLabel();
    });
    document.getElementById('zoomOutBtn').addEventListener('click', () => {
        cam.tz = Math.max(0.32, cam.tz * 0.8);
        updateZoomLabel();
    });
    document.getElementById('resetViewBtn').addEventListener('click', () => {
        flyToBoard();
        updateZoomLabel();
    });
    document.getElementById('fullscreenBtn').addEventListener('click', () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen?.().catch(() => {});
        } else {
            document.exitFullscreen?.().catch(() => {});
        }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (!document.getElementById('plainModal').hidden) {
                document.getElementById('plainModal').hidden = true;
            } else if (!layersPop.hidden) {
                layersPop.hidden = true;
                layersBtn.setAttribute('aria-expanded', 'false');
            } else if (!inspector.hidden) {
                closeInspector();
            } else if (!tourCard.hidden) {
                exitTour();
            }
        }
    });

    window.addEventListener('resize', () => {
        resizeCanvas();
        if (!activeNodeId) flyToBoard();
    });

    // ---------------------------------------------------------
    // 9. Boot
    // ---------------------------------------------------------
    applyTheme(currentTheme);
    resizeCanvas();
    flyToBoard();
    cam.x = cam.tx;
    cam.y = cam.ty;
    cam.zoom = cam.tz;
    updateZoomLabel();

    // Respect direct deep-link (#node=u4) — skip landing fade entirely
    const hashMatch = window.location.hash.match(/node=(u[1-8])/);
    if (hashMatch) {
        document.body.classList.add('instant-explore');
        openNode(hashMatch[1], false);
    }

    window.requestAnimationFrame(animate);
})();
