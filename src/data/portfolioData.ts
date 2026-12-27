export type ProjectId = 'pulsecheck' | 'ritual-roast' | 'otel-demo';

export interface PulseCheckStage {
  id: 'console' | 'iac' | 'eks';
  label: string;
  shortLabel: string;
  summary: string;
  provisioning: string;
  compute: string;
  delivery: string;
  security: string;
  observability: string;
  highlights: string[];
}

export interface RitualRoastTier {
  id: 'ec2' | 'fargate' | 'serverless';
  label: string;
  shortLabel: string;
  model: string;
  summary: string;
  compute: string;
  dataLayer: string;
  networking: string;
  scaling: string;
  security: string;
  opsProfile: string;
  costProfile: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary?: string;
  bullets: {
    topic?: string;
    detail: string;
  }[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  credential: string;
  date?: string;
  verifyUrl: string;
  featured?: boolean;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  program: string;
  institution: string;
  period: string;
}

export const PROFILE = {
  name: 'Yakup Sipahi',
  role: 'Cloud Infrastructure & DevOps Engineer',
  targetRoles: 'Cloud Engineer · Cloud Infrastructure Engineer · DevOps Engineer',
  location: 'Istanbul, Turkey',
  email: 'yakupwork86@gmail.com',
  phone: '+90 507 787 42 36',
  phoneHref: 'tel:+905077874236',
  portraitPath: '/assets/aistudio/31addd4d-d421-4a74-a6f2-0b8dd00d37cf_463e8300.png',
  cvPath: '/assets/aistudio/Yakup_Sipahi_CV_290f199f.pdf',
  cvDownloadName: 'Yakup_Sipahi_CV.pdf',
  headline: 'Designing and operating resilient cloud infrastructure across AWS and Huawei Cloud.',
  subhead:
    'Hands-on with multi-architecture AWS deployments, Terraform IaC, Kubernetes, and GitOps pipelines. Backed by production operations experience delivering zero-downtime upgrades, right-sizing, and automated disaster recovery.',
  availability: 'AWS Certified Solutions Architect – Associate · Open to Cloud & Infrastructure roles',
  links: {
    linkedin: 'https://www.linkedin.com/in/yakup-sipahi/',
    github: 'https://github.com/ykpsph',
    credly: 'https://www.credly.com/users/yakup-sipahi/badges#credly',
    medium: 'https://medium.com/@yakupwork86',
  },
  languages: [
    { name: 'Turkish', level: 'Native' },
    { name: 'English', level: 'Fluent' },
    { name: 'Chinese', level: 'Proficient' },
  ],
};

export const PROOF_METRICS = [
  {
    value: '30+',
    label: 'Compute instances right-sized',
    context: 'Eliminated idle spend via CloudEye analysis at Clous Cloud',
  },
  {
    value: '7+',
    label: 'Production DBs & ECS protected',
    context: 'Automated 5-minute incremental backups & tuned retention',
  },
  {
    value: '17',
    label: 'ECS hosts hardened',
    context: 'OS-level vulnerability remediation & Cloud Firewall rules',
  },
  {
    value: '6',
    label: 'Cloud certifications earned',
    context: 'AWS Solutions Architect – Associate + 5 Huawei Cloud credentials',
  },
];

export const PULSECHECK_STAGES: PulseCheckStage[] = [
  {
    id: 'console',
    label: 'Stage 1 · AWS Console',
    shortLabel: 'AWS Console',
    summary:
      'Baseline manual deployment validating networking, application connectivity, and asynchronous alerting before introducing automation.',
    provisioning: 'Manual AWS Console setup',
    compute: 'React frontend, FastAPI API, SQS worker',
    delivery: 'Manual builds and direct service deployment',
    security: 'Security groups, IAM roles, managed database isolation',
    observability: 'CloudWatch metrics and SNS email/alert routing',
    highlights: [
      'Deployed full uptime and AWS resource monitoring stack (React, FastAPI, PostgreSQL, SQS worker) end to end.',
      'Established clear failure modes and manual configuration dependencies to inform the Infrastructure as Code migration.',
      'Validated asynchronous event flow between SQS worker, Lambda functions, and SNS notifications.',
    ],
  },
  {
    id: 'iac',
    label: 'Stage 2 · Terraform + Ansible',
    shortLabel: 'Terraform + Ansible',
    summary:
      'Replaced manual console provisioning with reproducible Terraform infrastructure and Ansible-driven configuration management for CI.',
    provisioning: 'Terraform (VPC, RDS, SQS, SNS, Lambda, IAM) + Ansible',
    compute: 'Dedicated Jenkins server configured with Ansible',
    delivery: 'Automated Docker image builds and registry pushes to ECR',
    security: 'Least-privilege IAM policies defined in Terraform state',
    observability: 'CloudWatch logs & pipeline build status checks',
    highlights: [
      'Codified VPC, RDS, SQS, SNS, Lambda, and IAM resources in Terraform for repeatable environments.',
      'Configured the Jenkins CI server declaratively using Ansible playbooks.',
      'Eliminated manual drift between networking, database, and messaging resources.',
    ],
  },
  {
    id: 'eks',
    label: 'Stage 3 · Amazon EKS & GitOps',
    shortLabel: 'EKS + GitOps',
    summary:
      'Production-grade Kubernetes platform running Helm releases synced continuously via ArgoCD, with IRSA, Secrets Manager, and Prometheus/Grafana.',
    provisioning: 'Terraform-managed Amazon EKS cluster inside private subnets',
    compute: 'Containerized React, FastAPI & worker pods orchestrated on EKS',
    delivery: 'Jenkins builds & pushes to ECR; ArgoCD syncs Helm releases',
    security: 'Pod-level AWS access via IRSA & AWS Secrets Manager',
    observability: 'Prometheus scraping API metrics + Grafana dashboards',
    highlights: [
      'Built a full GitOps delivery loop: Jenkins pushes versioned container images to ECR while ArgoCD reconciles Helm charts onto EKS.',
      'Removed static AWS credentials by binding pod service accounts directly via IAM Roles for Service Accounts (IRSA).',
      'Injected database and runtime secrets securely from AWS Secrets Manager and monitored FastAPI with Prometheus and Grafana.',
    ],
  },
];

export const RITUAL_ROAST_TIERS: RitualRoastTier[] = [
  {
    id: 'ec2',
    label: '1 · 3-Tier EC2 & High Availability',
    shortLabel: '3-Tier EC2',
    model: 'Traditional IaaS',
    summary:
      'Classic multi-AZ virtual machine architecture designed for strict network segmentation, elastic scaling, and relational durability.',
    compute: 'EC2 instances in Auto Scaling Groups across multiple AZs',
    dataLayer: 'Multi-AZ RDS MySQL with automated failover',
    networking: 'Custom VPC with public, private, and isolated data subnets + NAT Gateway + ALB',
    scaling: 'Target-tracking Auto Scaling Group behind Application Load Balancer',
    security: 'Chained security groups + automated AWS Secrets Manager rotation',
    opsProfile: 'Higher — OS patching, AMI lifecycle, instance capacity tuning',
    costProfile: 'Fixed baseline for always-on EC2, NAT Gateway, and Multi-AZ RDS',
    highlights: [
      'Designed a custom multi-AZ VPC separating public ingress, private compute, and isolated database tiers.',
      'Configured chained security groups so database traffic is strictly restricted to application-tier instances.',
      'Automated database credential lifecycle with AWS Secrets Manager rotation.',
    ],
  },
  {
    id: 'fargate',
    label: '2 · Containerized ECS Fargate',
    shortLabel: 'ECS Fargate',
    model: 'Managed Containers',
    summary:
      'Decoupled Next.js frontend and Flask API running as independent serverless container services behind path-based load balancing.',
    compute: 'Independent ECS Fargate services packaged as Docker images in Amazon ECR',
    dataLayer: 'Managed persistent backend decoupled from stateless container tasks',
    networking: 'Application Load Balancer with path-based routing rules',
    scaling: 'Per-service task scaling independent between frontend and backend tiers',
    security: 'Task execution IAM roles, private networking, minimal container attack surface',
    opsProfile: 'Moderate — container definitions & CI/CD without host patching',
    costProfile: 'Balanced — pay per task vCPU/memory with right-sized service allocation',
    highlights: [
      'Packaged the Next.js frontend and Flask API into separate Docker images stored in Amazon ECR.',
      'Deployed each workload as an independent ECS Fargate service to allow decoupled scaling and deployments.',
      'Unified ingress through a single Application Load Balancer using path-based routing.',
    ],
  },
  {
    id: 'serverless',
    label: '3 · Event-Driven Serverless',
    shortLabel: 'Serverless',
    model: 'Fully Serverless',
    summary:
      'Zero-server modernization trading instance management and idle compute for managed edge delivery, API Gateway, Lambda, and DynamoDB.',
    compute: 'AWS Lambda functions invoked on demand via API Gateway',
    dataLayer: 'Amazon DynamoDB (on-demand NoSQL persistence)',
    networking: 'Amazon CloudFront CDN backed by private Amazon S3 static origin',
    scaling: 'Automatic concurrency scaling from zero to peak demand',
    security: 'Managed service boundaries, scoped Lambda execution roles, HTTPS edge termination',
    opsProfile: 'Lowest — no servers, clusters, or OS patching to maintain',
    costProfile: 'Pay-per-request — eliminates idle compute overhead for bursty traffic',
    highlights: [
      'Re-architected static delivery with Amazon S3 and CloudFront for low-latency global distribution.',
      'Replaced long-running API servers with API Gateway and stateless AWS Lambda handlers.',
      'Eliminated always-on database and compute baseline cost using Amazon DynamoDB.',
    ],
  },
];

export const OTEL_DEMO_INFO = {
  id: 'otel-demo' as const,
  title: 'OpenTelemetry Demo (Observability Lab)',
  kicker: 'Fork & Study · Distributed Tracing & Telemetry',
  repoUrl: 'https://github.com/ykpsph/opentelemetry-demo',
  upstreamUrl: 'https://github.com/open-telemetry/opentelemetry-demo',
  summary:
    'Hands-on deployment environment forked from the official CNCF OpenTelemetry Astronomy Shop reference repository to explore multi-service telemetry pipelines, distributed tracing, metrics collection, and observability tooling.',
  note: 'Transparently included as a reference lab fork rather than an original application.',
  stack: ['OpenTelemetry', 'Kubernetes', 'Docker', 'Prometheus', 'Grafana', 'Distributed Tracing'],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'independent',
    role: 'Independent Cloud Projects & Certification',
    company: 'Self-Directed Engineering',
    location: 'Istanbul, Turkey',
    period: '04/2026 – Present',
    summary:
      'Completed military service (07/2026) and earned AWS Certified Solutions Architect – Associate (06/2026) while building multi-architecture AWS and GitOps portfolio deployments and applying for Cloud Solutions Architect, Cloud Infrastructure, and DevOps Engineer roles.',
    bullets: [],
  },
  {
    id: 'clous',
    role: 'Solutions Architect',
    company: 'Clous Cloud',
    location: 'Remote / Istanbul',
    period: '07/2025 – 01/2026',
    bullets: [
      {
        topic: 'Kubernetes & High Availability',
        detail:
          'Executed zero-downtime Kubernetes control-plane upgrades on production Huawei CCE clusters, following structured pre-upgrade validation, control-plane backup, and post-upgrade health checks across nodes, services, and workloads.',
      },
      {
        topic: 'Cost Optimization (FinOps)',
        detail:
          'Right-sized 30+ over-provisioned compute instances across production workloads by analyzing CPU/memory utilization in CloudEye, reprovisioning each to its optimal instance type and eliminating unnecessary monthly infrastructure spend.',
      },
      {
        topic: 'Disaster Recovery & Data Operations',
        detail:
          'Designed and maintained automated backup policies across 7+ production databases and ECS compute instances, including 5-minute incremental backups and tuned retention windows to meet recovery objectives.',
      },
      {
        topic: 'Network Security & Traffic Management',
        detail:
          'Remediated OS-level vulnerabilities across 17 production ECS instances, implemented and validated Cloud Firewall inbound block rules against business-critical traffic flows, and configured secure Site-to-Site VPN tunnels for external network integrations.',
      },
      {
        topic: 'Change Management',
        detail:
          'Authored and executed formal, risk-classified (L1–L3) change management documents for high-impact production operations — including Kubernetes upgrades, firewall policy changes, and SSL certificate/DNS migrations — each with defined rollback plans and post-implementation validation.',
      },
      {
        topic: 'Observability & Incident Response',
        detail:
          'Built proactive monitoring and alerting dashboards using CloudEye (and Prometheus/Grafana standards), tuning alert thresholds and resolving critical production incidents to minimize downtime.',
      },
    ],
  },
  {
    id: 'huawei',
    role: 'Java Backend Developer',
    company: 'Huawei',
    location: 'Istanbul, Turkey',
    period: '05/2024 – 05/2025',
    bullets: [
      {
        detail:
          'Worked on an internal enterprise project for Huawei’s Brazil office, implementing backend features using Java and Spring Boot to build microservices tailored to evolving customer requirements.',
      },
      {
        detail:
          'Designed and developed RESTful APIs as part of a scalable microservices architecture, focusing on maintainability and performance.',
      },
      {
        detail:
          'Contributed to cross-functional communication by assisting with Chinese-to-Turkish translations for technical teams and documentation.',
      },
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: 'Solutions Architect – Associate',
    issuer: 'Amazon Web Services',
    credential: 'AWS Certified',
    date: '06/2026',
    verifyUrl: 'https://imgur.com/a/CVT4sIG',
    featured: true,
  },
  {
    name: 'HCCDA – Tech Essentials',
    issuer: 'Huawei Cloud',
    credential: 'Developer Associate',
    verifyUrl: 'https://imgur.com/a/D8iA1b6',
  },
  {
    name: 'HCCDA – Cloud Native',
    issuer: 'Huawei Cloud',
    credential: 'Developer Associate',
    verifyUrl: 'https://imgur.com/a/8gqgHYn',
  },
  {
    name: 'HCCDA – AI',
    issuer: 'Huawei Cloud',
    credential: 'Developer Associate',
    verifyUrl: 'https://imgur.com/a/Ueq6bGd',
  },
  {
    name: 'HCCDP – GaussDB',
    issuer: 'Huawei Cloud',
    credential: 'Developer Professional',
    verifyUrl: 'https://imgur.com/a/EZL9Tq4',
  },
  {
    name: 'Technical Professional',
    issuer: 'Huawei Cloud',
    credential: 'Cloud Certification',
    verifyUrl: 'https://imgur.com/a/IaZ5KgT',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'AWS Services',
    items: [
      'EC2',
      'S3',
      'VPC',
      'IAM',
      'SNS',
      'SQS',
      'RDS',
      'DynamoDB',
      'Lambda',
      'ALB',
      'CloudFront',
      'EKS',
      'ECS',
      'ECR',
      'Cognito',
      'Secrets Manager',
      'KMS',
      'CloudWatch',
      'Auto Scaling',
      'API Gateway',
    ],
  },
  {
    category: 'Huawei Cloud',
    items: ['ECS', 'CCE', 'CFW', 'OBS', 'EVS', 'ELB', 'RDS', 'DDS', 'CBR', 'CloudEye'],
  },
  {
    category: 'Containers & Orchestration',
    items: ['Docker', 'Kubernetes', 'Helm', 'Amazon EKS', 'ECS Fargate', 'Huawei CCE'],
  },
  {
    category: 'Infrastructure as Code & Config',
    items: ['Terraform', 'Ansible'],
  },
  {
    category: 'CI/CD & GitOps',
    items: ['GitHub Actions', 'Jenkins', 'ArgoCD', 'Git', 'GitHub'],
  },
  {
    category: 'Observability & Monitoring',
    items: ['Prometheus', 'Grafana', 'CloudWatch', 'CloudEye', 'OpenTelemetry'],
  },
  {
    category: 'Programming, Databases & OS',
    items: ['Java (Spring Boot)', 'Python', 'Linux', 'Shell', 'PostgreSQL', 'MySQL', 'Maven', 'Gradle'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    program: 'B.Eng. in Computer Science and Technologies',
    institution: 'Ningbo University of Technology',
    period: '2018 – 2022',
  },
  {
    program: 'International Business (Chinese)',
    institution: 'Ningbo University',
    period: '2017 – 2018',
  },
  {
    program: 'Chinese Language Program',
    institution: 'Ningbo University',
    period: '2014 – 2017',
  },
];
