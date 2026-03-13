import { DeveloperType } from '../types';

export const developerTypes: DeveloperType[] = [
  {
    id: 'frontend',
    title: 'Frontend Engineer',
    subtitle: 'Architect of the visible web',
    description: 'Turns design mockups into pixel-perfect, blazing-fast, interactive experiences. Masters the browser, the DOM, and the art of making users forget they\'re using software.',
    accent: '#00f5ff',
    secondaryAccent: '#9b5de5',
    languages: ['JavaScript', 'TypeScript', 'CSS'],
    tools: ['VS Code', 'Chrome DevTools', 'Figma', 'Webpack', 'React', 'Next.js'],
    platforms: [
      { name: 'Web', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z' }
    ],
    traits: ['CSS Perfectionist', 'Animation Obsessed', 'A11y Advocate', 'Performance Hunter', 'Design-Dev Bridge'],
    stack: 'React / Next.js / TypeScript / Tailwind',
    powerMove: 'Ships 60fps animations without a single dropped frame',
  },
  {
    id: 'backend',
    title: 'Backend Engineer',
    subtitle: 'Guardian of the server realm',
    description: 'Builds the invisible fortress — APIs, databases, auth, caching, queues. Everything that powers the app while nobody\'s watching. Obsessed with uptime and query optimization.',
    accent: '#ffd60a',
    secondaryAccent: '#f72585',
    languages: ['Python', 'Go', 'SQL'],
    tools: ['PostgreSQL', 'Redis', 'Docker', 'Nginx', 'FastAPI', 'Postman'],
    platforms: [
      { name: 'Cloud', icon: 'M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z' },
      { name: 'CLI', icon: 'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V6h16v12zM6 10l1.41-1.41L11 12.17l-3.59 3.59L6 14.34 8.17 12 6 10zm5 4h6v-2h-6v2z' }
    ],
    traits: ['API Craftsman', 'Database Wizard', 'Security Paranoid', 'Async Thinker', 'Log Whisperer'],
    stack: 'Python / FastAPI / PostgreSQL / Redis / Docker',
    powerMove: 'Handles 100k req/s on a single server with zero cold starts',
  },
  {
    id: 'mobile',
    title: 'Mobile Developer',
    subtitle: 'Master of the pocket computer',
    description: 'Crafts native experiences for glass rectangles that live in pockets. Navigates platform SDKs, hardware APIs, and the brutal App Store review process — then ships flawless UX anyway.',
    accent: '#f72585',
    secondaryAccent: '#00f5ff',
    languages: ['Swift', 'Kotlin', 'Dart'],
    tools: ['Xcode', 'Android Studio', 'Flutter', 'Firebase', 'TestFlight', 'Figma'],
    platforms: [
      { name: 'Mobile', icon: 'M15.5 1h-8C6.12 1 5 2.12 5 3.5v17C5 21.88 6.12 23 7.5 23h8c1.38 0 2.5-1.12 2.5-2.5v-17C18 2.12 16.88 1 15.5 1zm-4 21c-.83 0-1.5-.67-1.5-1.5S10.67 19 11.5 19s1.5.67 1.5 1.5S12.33 22 11.5 22zm4.5-4H7V4h9v14z' }
    ],
    traits: ['Platform Native', 'Battery Conscious', 'Haptic Feedback Lover', 'Offline-First', 'App Store Veteran'],
    stack: 'Swift (iOS) · Kotlin (Android) · Flutter (Cross)',
    powerMove: 'Ships buttery 120fps UI that still works with no internet',
  },
  {
    id: 'systems',
    title: 'Systems Engineer',
    subtitle: 'Closer to the metal than most dare',
    description: 'Writes code that talks directly to hardware. Memory is manual, performance is surgical. Compilers, kernels, embedded systems — if it runs on silicon, they can tame it.',
    accent: '#ce422b',
    secondaryAccent: '#ffd60a',
    languages: ['Rust', 'C++'],
    tools: ['GDB', 'LLVM', 'CMake', 'Valgrind', 'VS Code', 'Clang'],
    platforms: [
      { name: 'Desktop', icon: 'M20 18c1.1 0 1.99-.9 1.99-2L22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z' },
      { name: 'Embedded', icon: 'M7 4v16h10V4H7zm8 14H9V6h6v12zm-3-3c.55 0 1-.45 1-1s-.45-1-1-1-1 .45-1 1 .45 1 1 1z' }
    ],
    traits: ['Memory Maestro', 'Zero-Copy Zealot', 'Undefined Behavior Hunter', 'SIMD Sorcerer', 'Borrow Checker Victor'],
    stack: 'Rust / C++ / LLVM / No GC / No Mercy',
    powerMove: 'Squeezes 10x performance from code that was already "fast enough"',
  },
  {
    id: 'fullstack',
    title: 'Full Stack Developer',
    subtitle: 'End-to-end architect of digital products',
    description: 'Speaks every layer of the stack fluently. Context-switches between database schemas and CSS animations without blinking. The Swiss army knife that ships complete products solo.',
    accent: '#9b5de5',
    secondaryAccent: '#00f5ff',
    languages: ['TypeScript', 'Python', 'SQL'],
    tools: ['VS Code', 'Docker', 'PostgreSQL', 'React', 'Next.js', 'Prisma'],
    platforms: [
      { name: 'Web', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z' },
      { name: 'Cloud', icon: 'M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z' }
    ],
    traits: ['Stack Polyglot', 'Product-Minded', 'Solo Shipper', 'T-shaped Skills', 'Infrastructure Aware'],
    stack: 'Next.js / TypeScript / PostgreSQL / Prisma / Vercel',
    powerMove: 'Deploys a fully functional app with auth, DB and payments in one weekend',
  },
  {
    id: 'devops',
    title: 'DevOps / Platform Engineer',
    subtitle: 'Keeper of the infrastructure kingdom',
    description: 'Automates everything that can be automated. Builds the roads developers drive on — CI/CD, container orchestration, infrastructure as code. When prod goes down, they wake up.',
    accent: '#4ecdc4',
    secondaryAccent: '#ffd60a',
    languages: ['Go', 'Python', 'SQL'],
    tools: ['Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Prometheus', 'Grafana'],
    platforms: [
      { name: 'Cloud', icon: 'M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z' },
      { name: 'CLI', icon: 'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V6h16v12zM6 10l1.41-1.41L11 12.17l-3.59 3.59L6 14.34 8.17 12 6 10zm5 4h6v-2h-6v2z' }
    ],
    traits: ['Pipeline Perfectionist', 'YAML Whisperer', 'On-Call Hero', 'GitOps Purist', 'Uptime Obsessed'],
    stack: 'Kubernetes / Terraform / Helm / ArgoCD / Prometheus',
    powerMove: 'Zero-downtime deploys with automatic rollback before users notice',
  },
];
