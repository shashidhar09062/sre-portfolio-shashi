export const profile = {
  name: 'Shashidhar Biradar',
  title: 'Site Reliability Engineer',
  brand: 'Isometric',
  brandTagline: 'Reliability in motion',
  location: 'Pune, India',
  email: 'shashidharbiradar24@gmail.com',
  github: 'https://github.com/shashidhar09062',
  linkedin: 'https://www.linkedin.com/in/shashidhar-biradar-75a1562b2/',
  resumePublic: '/resume/Shashidhar_Biradar_Resume_Public.pdf',
  headline: 'Engineering systems that stay reliable.',
  supportingStatement:
    'I work across cloud infrastructure, deployments, automation and observability to help build, operate and troubleshoot reliable systems.',
  heroButtons: [
    { label: 'Explore my work', href: '#projects', variant: 'primary' },
    { label: 'View resume', href: '/resume/Shashidhar_Biradar_Resume_Public.pdf', variant: 'secondary', download: true },
    { label: 'Contact me', href: '#contact', variant: 'ghost' },
  ],
};

export const about = {
  intro: `I'm a Site Reliability Engineer at EazyWay.io, where I support the servers, clusters, pipelines and signals that decide whether a product is available when someone needs it.`,
  body: [
    `My work moves between production and pre-production environments: keeping Linux servers healthy, deploying and troubleshooting containerised workloads, maintaining Helm releases, and making sure a deployment can be repeated without drama. When something breaks, I follow it through logs, metrics and network paths until the cause is understood rather than guessed at.`,
    `I care about making operations legible — dashboards that answer real questions, alerts that deserve attention, and infrastructure defined in code so it can be reviewed, rebuilt and improved. The goal is not more tooling; it is fewer surprises.`,
  ],
  facts: [
    { label: 'Currently', value: 'Site Reliability Engineer, EazyWay.io' },
    { label: 'Focus', value: 'Reliability, observability, infrastructure automation' },
    { label: 'Based in', value: 'Pune, Maharashtra, India' },
    { label: 'Education', value: 'BE Computer Engineering, SPPU — 2025' },
  ],
  disciplines: [
    {
      title: 'Production reliability',
      detail: 'Supporting production and pre-production environments with monitoring, capacity awareness and incident response.',
    },
    {
      title: 'Linux & systems',
      detail: 'Day-to-day administration, service health checks, log analysis and performance tuning on Linux servers.',
    },
    {
      title: 'Containers & orchestration',
      detail: 'Docker images and Compose workflows, Kubernetes/K3s workloads with Helm releases and Traefik ingress.',
    },
    {
      title: 'CI/CD & release safety',
      detail: 'Jenkins declarative pipelines and GitHub Actions workflows for repeatable build, test and deployment.',
    },
    {
      title: 'Observability',
      detail: 'Prometheus, Grafana, Alertmanager, Loki and Promtail for metrics, alerting and centralised logs.',
    },
    {
      title: 'Infrastructure as code',
      detail: 'Terraform and Ansible for environments that can be reviewed, rebuilt and reasoned about.',
    },
  ],
};

export type SkillDistrict = {
  id: string;
  index: string;
  category: string;
  technologies: string[];
  note: string;
  visual: string;
};

export const skills: { categories: SkillDistrict[] } = {
  categories: [
    {
      id: 'cloud',
      index: '01',
      category: 'Cloud Infrastructure',
      technologies: [
        'AWS', 'Microsoft Azure', 'DigitalOcean',
        'EC2', 'S3', 'IAM', 'VPC', 'EBS', 'CloudWatch',
        'Azure Virtual Machines', 'Azure Storage', 'VNet', 'NSG', 'Azure Monitor',
      ],
      note: 'Compute, storage, identity, networking and monitoring across major cloud providers.',
      visual: 'Connected cloud platforms provide compute, storage, identity and network boundaries.',
    },
    {
      id: 'linux',
      index: '02',
      category: 'Linux & Systems',
      technologies: [
        'Linux', 'Ubuntu', 'System Administration',
        'Process Management', 'Permissions', 'System Troubleshooting',
        'Shell Scripting', 'systemd', 'Package Management',
      ],
      note: 'Server administration, service health checks, log analysis and hardening.',
      visual: 'Operating-system server structures hold the services that everything else depends on.',
    },
    {
      id: 'containers',
      index: '03',
      category: 'Containers & Kubernetes',
      technologies: [
        'Docker', 'Docker Compose', 'Dockerfile', 'Docker Hub',
        'Kubernetes', 'K3s', 'Helm', 'Traefik',
        'Horizontal Pod Autoscaling',
      ],
      note: 'Image builds, workload deployment, Helm releases and ingress with SSL termination.',
      visual: 'Container workloads are organised and managed through an orchestration layer.',
    },
    {
      id: 'iac',
      index: '04',
      category: 'Infrastructure as Code',
      technologies: ['Terraform', 'Ansible'],
      note: 'Repeatable provisioning and configuration management for consistent environments.',
      visual: 'Provisioning modules assemble infrastructure from reviewed, versioned code.',
    },
    {
      id: 'cicd',
      index: '05',
      category: 'CI/CD & Deployment',
      technologies: [
        'Jenkins', 'GitHub Actions', 'Git', 'GitHub',
        'Docker Image Builds', 'Deployment Automation',
        'Blue-Green Deployment Concepts',
      ],
      note: 'Declarative pipelines, workflow design and automated build, test and deployment stages.',
      visual: 'Code moves through build, test, deployment and verification stages on one conveyor.',
    },
    {
      id: 'observability',
      index: '06',
      category: 'Observability',
      technologies: [
        'Prometheus', 'Grafana', 'Node Exporter',
        'Alertmanager', 'Loki', 'Promtail',
        'Metrics', 'Logs', 'Alerting', 'Troubleshooting',
      ],
      note: 'Metrics collection, dashboards, alert routing and centralised log aggregation.',
      visual: 'Monitoring towers collect metrics and logs, then turn them into alerts and dashboards.',
    },
    {
      id: 'networking',
      index: '07',
      category: 'Networking',
      technologies: [
        'DNS', 'Nginx', 'Apache', 'TCP/IP',
        'Reverse Proxies', 'Firewall Fundamentals',
        'SSL/TLS', 'HTTPS',
      ],
      note: 'Reverse proxying, routing, certificate management and network troubleshooting.',
      visual: 'Gateways and bridges route traffic, terminate TLS and enforce network boundaries.',
    },
    {
      id: 'development',
      index: '08',
      category: 'Development & Testing',
      technologies: [
        'Python', 'FastAPI', 'REST APIs',
        'Next.js', 'React', 'TypeScript',
        'PostgreSQL', 'Playwright', 'API Testing', 'Regression Testing', 'Node.js',
      ],
      note: 'Backend services, typed front ends, API contracts and automated browser checks.',
      visual: 'Test stations run browser and API checks so failures surface before release.',
    },
    {
      id: 'ai',
      index: '09',
      category: 'AI-Assisted Engineering',
      technologies: [
        'Ollama', 'Qwen2.5-Coder', 'Kilo Code',
        'Codex CLI', 'RAG Fundamentals',
      ],
      note: 'Local model inference and AI-assisted engineering workflows, used as practical tools.',
      visual: 'A local inference server runs coding models close to the code and data.',
    },
  ],
};

export const experience = {
  roles: [
    {
      company: 'EazyWay.io',
      title: 'Site Reliability Engineer',
      period: 'December 2025 – Present',
      location: 'Pune, Maharashtra, India',
      summary: 'Supporting production and pre-production application environments with a focus on reliability, automation and observability.',
      workstreams: [
        {
          title: 'Production environment support',
          detail: 'Maintaining availability across production and pre-production environments through monitoring, capacity awareness and day-to-day incident response.',
          tags: ['Production', 'Pre-production', 'Incident response'],
          station: 'operations',
        },
        {
          title: 'Linux server operations',
          detail: 'Service health checks, system updates, log analysis and performance optimisation on Linux servers, plus Docker image builds published to registries.',
          tags: ['Linux', 'Docker', 'Docker Compose'],
          station: 'linux',
        },
        {
          title: 'Kubernetes & ingress',
          detail: 'Deploying, scaling and troubleshooting Kubernetes/K3s workloads, maintaining Helm releases and configuring Traefik for ingress and SSL termination.',
          tags: ['Kubernetes', 'K3s', 'Helm', 'Traefik'],
          station: 'kubernetes',
        },
        {
          title: 'CI/CD & infrastructure automation',
          detail: 'Building Jenkins declarative pipelines and GitHub Actions workflows, and provisioning repeatable environments with Terraform and Ansible.',
          tags: ['Jenkins', 'GitHub Actions', 'Terraform', 'Ansible'],
          station: 'deployment',
        },
        {
          title: 'Observability & incidents',
          detail: 'Operating Prometheus, Grafana, Alertmanager, Loki and Promtail, and performing root cause analysis on failed releases, migrations and service degradations.',
          tags: ['Prometheus', 'Grafana', 'Loki', 'Alertmanager'],
          station: 'monitoring',
        },
        {
          title: 'Networking & release quality',
          detail: 'Resolving DNS, Nginx/Traefik proxy and SSL certificate issues, and supporting integration testing with Playwright and TypeScript browser automation.',
          tags: ['DNS', 'Nginx', 'SSL/TLS', 'Playwright'],
          station: 'recovery',
        },
      ],
      technologies: [
        'Kubernetes', 'Docker', 'Helm', 'Traefik',
        'Terraform', 'Ansible', 'Jenkins', 'GitHub Actions',
        'Prometheus', 'Grafana', 'Loki', 'Linux',
        'AWS', 'Azure', 'Nginx',
      ],
    },
  ],
};

export const projects = {
  featured: [
    {
      index: '01',
      title: 'Centralized Observability Stack',
      status: 'Production Experience',
      problem: 'Metrics, logs and alerts were spread across separate tools, so answering a simple operational question meant stitching together several dashboards and log queries.',
      work: 'Implemented a single observability path: Prometheus scrapes metrics with custom alerting rules, Grafana visualises service health, Alertmanager routes and deduplicates alerts, and Loki with Promtail collects container logs. The stack runs on Kubernetes with Helm-managed releases and persistent storage.',
      architecture: 'Collectors and exporters feed Prometheus and Loki; Grafana queries both as the read surface; Alertmanager owns notification routing.',
      technologies: ['Prometheus', 'Grafana', 'Loki', 'Promtail', 'Alertmanager', 'Helm', 'Kubernetes'],
      schematic: {
        source: 'Applications · Nodes · Exporters',
        process: 'Prometheus · Promtail',
        output: 'Grafana · Alertmanager · Loki',
      },
      isIllustrative: false,
    },
    {
      index: '02',
      title: 'Application Development & Backend Integration',
      status: 'Production Experience',
      problem: 'Product features needed a typed frontend, a clear API contract and a relational data model that could be maintained after launch.',
      work: 'Worked across the stack with Next.js App Router and React Server Components, TypeScript, FastAPI for async backends and PostgreSQL for relational data, including REST endpoints and documented API behaviour.',
      architecture: 'Next.js front end → REST API → FastAPI service layer → PostgreSQL.',
      technologies: ['Next.js', 'React', 'TypeScript', 'FastAPI', 'Python', 'PostgreSQL', 'REST APIs'],
      schematic: {
        source: 'Next.js · React · TypeScript',
        process: 'REST API · FastAPI',
        output: 'PostgreSQL',
      },
      isIllustrative: false,
    },
    {
      index: '03',
      title: 'Software Testing & Browser Automation',
      status: 'Production Experience',
      problem: 'Manual regression passes were slow and easy to under-cover as releases accumulated.',
      work: 'Combined exploratory and regression testing with Playwright and TypeScript end-to-end suites, API validation and CI integration so failures surfaced before deployment rather than after.',
      architecture: 'Playwright suites triggered by CI, with API checks alongside browser coverage.',
      technologies: ['Playwright', 'TypeScript', 'Node.js', 'API Testing', 'CI'],
      schematic: {
        source: 'Playwright · TypeScript Suites',
        process: 'CI Pipeline',
        output: 'Regression Results · API Checks',
      },
      isIllustrative: false,
    },
  ],
  supporting: [
    {
      index: '04',
      title: 'TRIO — Local AI Engineering Assistant',
      status: 'Exploratory Prototype',
      problem: 'Exploring whether day-to-day engineering assistance can run locally, without sending source code to an external provider.',
      work: 'A browser-based chat interface backed by FastAPI and Ollama, using Qwen2.5-Coder for code explanation, refactoring and debugging. Kept as an exploration of local inference and retrieval rather than a finished product.',
      architecture: 'Browser client → FastAPI service → Ollama runtime → local coding model.',
      technologies: ['Python', 'FastAPI', 'Ollama', 'Qwen2.5-Coder'],
      schematic: {
        source: 'Browser Chat Client',
        process: 'FastAPI Service',
        output: 'Ollama · Local Model',
      },
      isIllustrative: false,
    },
    {
      index: '05',
      title: 'NEXUS — Cloud Reliability Platform (Concept)',
      status: 'Planned · In Design',
      problem: 'Reliability context is usually fragmented across monitoring, logs, alerts and incident notes. The aim is one operational surface instead of five browser tabs.',
      work: 'Currently a designed concept, not a shipped product. The planned architecture pairs a Next.js interface with a FastAPI aggregation layer, containerised deployment, and read integrations for Prometheus, Grafana, Loki and Alertmanager.',
      architecture: 'Read-only aggregation in front of existing observability sources, so teams keep their current tooling while gaining a unified view.',
      technologies: ['Next.js', 'FastAPI', 'Docker', 'Prometheus', 'Grafana', 'Loki', 'Alertmanager'],
      schematic: {
        source: 'Prometheus · Loki · Alertmanager',
        process: 'FastAPI Aggregation',
        output: 'Next.js Reliability Console',
      },
      isIllustrative: true,
    },
  ],
};

export const principles = [
  {
    title: 'Reliability',
    detail: 'Availability is a product decision, not an afterthought. Systems should be designed for the failure modes they will actually meet.',
    icon: 'shield',
    visual: 'A load-bearing arch that stays standing while traffic crosses it.',
  },
  {
    title: 'Resilience',
    detail: 'Systems must degrade gracefully. Design for partial failure, implement circuit breakers, bulkheads and timeouts so one component\'s struggle does not cascade.',
    icon: 'activity',
    visual: 'Stacked springs absorb a shock so the platform above keeps level.',
  },
  {
    title: 'Observability',
    detail: 'If a system cannot be measured, its health is a guess. Metrics, logs and alerts should answer questions before an incident asks them.',
    icon: 'monitor',
    visual: 'A monitoring tower receives signals and displays live state.',
  },
  {
    title: 'Automation',
    detail: 'Automate the repeatable work, keep changes reviewable, and make sure a human still owns the outcome when the automation stops.',
    icon: 'zap',
    visual: 'A gear train turns one input into a repeatable output.',
  },
  {
    title: 'Security',
    detail: 'Least privilege, explicit network boundaries and careful certificate handling are part of the build, not a hardening pass at the end.',
    icon: 'lock',
    visual: 'A hardened gate checks every packet before it passes.',
  },
  {
    title: 'Simplicity',
    detail: 'Every added component is another thing to operate. Prefer the smallest system that meets the requirement and can be explained clearly.',
    icon: 'minus-circle',
    visual: 'One clean block on a plinth. Nothing extra to operate.',
  },
  {
    title: 'Continuous Improvement',
    detail: 'Incidents are information. Document the cause, fix the system rather than the symptom, and leave the runbook better than it was found.',
    icon: 'refresh-cw',
    visual: 'Steps rise in a loop: each incident lifts the next baseline.',
  },
];

export const aiLearning = {
  tools: [
    { name: 'Ollama', description: 'Local LLM inference runtime' },
    { name: 'Qwen2.5-Coder', description: 'Code-specialized open model' },
    { name: 'Kilo Code', description: 'AI-assisted development environment' },
    { name: 'Codex CLI', description: 'OpenAI Codex command-line interface' },
    { name: 'RAG Fundamentals', description: 'Retrieval-augmented generation patterns' },
  ],
  interests: [
    'Advanced Kubernetes (CKA preparation)',
    'Service Mesh (Istio, Linkerd)',
    'eBPF & Kernel Observability',
    'Platform Engineering',
    'GitOps at Scale (ArgoCD, Flux)',
    'Database Reliability Engineering',
    'Security & Compliance Automation',
    'Cost Optimization (FinOps)',
  ],
};

export const education = {
  degree: {
    title: 'Bachelor of Engineering',
    field: 'Computer Engineering',
    institution: 'Savitribai Phule Pune University',
    year: '2025',
    cgpa: '7.0 / 10',
    description: 'Coursework spanning operating systems, computer networks, databases, software engineering and cloud computing fundamentals.',
  },
  training: [
    {
      title: 'AWS Solutions Architect — Associate Training',
      provider: 'IT Skill Nest',
      description: 'Cloud architecture, core AWS services, security, networking and cost-aware design, structured around the Solutions Architect Associate syllabus.',
      topics: ['EC2', 'S3', 'VPC', 'IAM', 'RDS', 'CloudWatch', 'Auto Scaling'],
    },
    {
      title: 'Microsoft Azure Training',
      provider: 'IT Skill Nest',
      description: 'Azure compute, virtual networking, identity, storage and monitoring for enterprise-style cloud deployments.',
      topics: ['Virtual Machines', 'VNet', 'NSG', 'Storage', 'Azure AD', 'Azure Monitor'],
    },
    {
      title: 'Linux System Administration Training',
      provider: 'IT Skill Nest',
      description: 'Hands-on Linux administration: installation, users, file systems, services, networking, hardening and shell automation.',
      topics: ['systemd', 'Shell Scripting', 'Networking', 'Security Hardening', 'Log Management'],
    },
  ],
};

export const contact = {
  headline: "Let's build reliable systems.",
  statusCode: '200 OK',
  intro:
    'Open to conversations about reliability engineering, cloud infrastructure and observability — and to SRE roles where careful operations matter.',
  channels: [
    {
      id: 'email',
      label: 'Email',
      value: 'shashidharbiradar24@gmail.com',
      href: 'mailto:shashidharbiradar24@gmail.com',
      icon: 'mail',
      external: false,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/shashidhar09062',
      href: 'https://github.com/shashidhar09062',
      icon: 'github',
      external: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/shashidhar-biradar',
      href: 'https://www.linkedin.com/in/shashidhar-biradar-75a1562b2/',
      icon: 'linkedin',
      external: true,
    },
    {
      id: 'location',
      label: 'Location',
      value: 'Pune, Maharashtra, India',
      href: null,
      icon: 'map-pin',
      external: false,
    },
  ],
};

export const navigation = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#principles', label: 'Principles' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];
