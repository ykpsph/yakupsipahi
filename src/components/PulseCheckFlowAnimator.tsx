import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import {
  AnsibleIcon,
  ArgoCdIcon,
  AwsAlbIcon,
  AwsEc2JenkinsIcon,
  AwsEcrIcon,
  AwsEksK8sIcon,
  AwsEventBridgeIcon,
  AwsIamIcon,
  AwsIgwIcon,
  AwsLambdaIcon,
  AwsNatIcon,
  AwsRdsIcon,
  AwsRegionFlagIcon,
  AwsSecretsManagerIcon,
  AwsSnsIcon,
  AwsSqsDlqIcon,
  AwsSqsIcon,
  AwsVpcIcon,
  DeveloperIcon,
  DockerIcon,
  EmailIcon,
  FastApiIcon,
  GitHubIcon,
  GrafanaIcon,
  IconProps,
  PostgresMigrateIcon,
  PrometheusIcon,
  ReactIcon,
  TerraformIcon,
  UsersIcon,
} from './AwsIcons';

type FlowCategory = 'user' | 'app' | 'cicd' | 'monitoring' | 'iac';
type FilterMode = 'all' | FlowCategory;
type ViewMode = 'animated' | 'lld' | 'annotated';

type NodeId =
  | 'users'
  | 'developer'
  | 'github'
  | 'terraform'
  | 'ansible'
  | 'eventbridge'
  | 'lambda'
  | 'iam'
  | 'igw'
  | 'alb'
  | 'nat'
  | 'jenkins'
  | 'frontend'
  | 'api'
  | 'worker'
  | 'db-migrate'
  | 'irsa'
  | 'lb-controller'
  | 'argocd'
  | 'prometheus'
  | 'grafana'
  | 'rds'
  | 'ecr'
  | 'sqs'
  | 'sqs-dlq'
  | 'sns'
  | 'email'
  | 'secrets';

interface DiagramNode {
  id: NodeId;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  w: number;
  h: number;
  accent: string;
  Icon: React.ComponentType<IconProps>;
  badge?: string;
}

interface DiagramEdge {
  id: string;
  from: NodeId;
  to: NodeId;
  d: string;
  category: FlowCategory;
  label?: string;
  labelX?: number;
  labelY?: number;
  dashed?: boolean;
  steps: number[];
}

interface FlowStep {
  num: number;
  id: string;
  category: FlowCategory;
  title: string;
  routeBadge: string;
  description: string;
  nodes: NodeId[];
  revealNodes: NodeId[];
  edges: string[];
  chain: { id: NodeId; role?: string }[];
}

const CATEGORY_META: Record<
  FlowCategory,
  { label: string; color: string; softBg: string; border: string; text: string }
> = {
  user: {
    label: 'User traffic',
    color: '#2563EB',
    softBg: '#EFF6FF',
    border: '#BFDBFE',
    text: '#1D4ED8',
  },
  app: {
    label: 'App flow',
    color: '#EA580C',
    softBg: '#FFF7ED',
    border: '#FED7AA',
    text: '#C2410C',
  },
  cicd: {
    label: 'CI/CD & GitOps',
    color: '#16A34A',
    softBg: '#F0FDF4',
    border: '#BBF7D0',
    text: '#15803D',
  },
  monitoring: {
    label: 'Monitoring & Alerts',
    color: '#DB2777',
    softBg: '#FDF2F8',
    border: '#FBCFE8',
    text: '#BE185D',
  },
  iac: {
    label: 'IaC',
    color: '#7C3AED',
    softBg: '#F5F3FF',
    border: '#DDD6FE',
    text: '#6D28D9',
  },
};

const NODES: DiagramNode[] = [
  // Top strip: IaC
  {
    id: 'terraform',
    label: 'Terraform',
    sublabel: 'All AWS Resources',
    x: 526,
    y: 18,
    w: 136,
    h: 48,
    accent: '#7C3AED',
    Icon: TerraformIcon,
  },
  {
    id: 'ansible',
    label: 'Ansible',
    sublabel: 'Configures Jenkins',
    x: 682,
    y: 18,
    w: 138,
    h: 48,
    accent: '#B91C1C',
    Icon: AnsibleIcon,
  },

  // Left external column
  {
    id: 'users',
    label: 'Users',
    sublabel: 'Browser (HTTP)',
    x: 24,
    y: 230,
    w: 138,
    h: 54,
    accent: '#2563EB',
    Icon: UsersIcon,
  },
  {
    id: 'developer',
    label: 'Developer',
    sublabel: 'Workstation',
    x: 24,
    y: 356,
    w: 138,
    h: 52,
    accent: '#16A34A',
    Icon: DeveloperIcon,
  },
  {
    id: 'github',
    label: 'GitHub',
    sublabel: '03-eks-jenkins · Helm',
    x: 18,
    y: 452,
    w: 152,
    h: 56,
    accent: '#16A34A',
    Icon: GitHubIcon,
  },

  // AWS Region top services (outside VPC)
  {
    id: 'eventbridge',
    label: 'EventBridge',
    sublabel: 'rate: 1 minute',
    x: 274,
    y: 108,
    w: 146,
    h: 52,
    accent: '#E7157B',
    Icon: AwsEventBridgeIcon,
  },
  {
    id: 'lambda',
    label: 'Lambda',
    sublabel: 'dispatcher',
    x: 452,
    y: 108,
    w: 138,
    h: 52,
    accent: '#ED7100',
    Icon: AwsLambdaIcon,
  },
  {
    id: 'iam',
    label: 'IAM + OIDC',
    sublabel: 'roles for pods (IRSA)',
    x: 822,
    y: 108,
    w: 162,
    h: 52,
    accent: '#DD344C',
    Icon: AwsIamIcon,
  },

  // Public Subnets
  {
    id: 'igw',
    label: 'IGW',
    sublabel: 'Internet GW',
    x: 248,
    y: 230,
    w: 112,
    h: 54,
    accent: '#8C4FFF',
    Icon: AwsIgwIcon,
  },
  {
    id: 'alb',
    label: 'ALB',
    sublabel: 'HTTP :80 · /api/*',
    x: 394,
    y: 230,
    w: 144,
    h: 54,
    accent: '#8C4FFF',
    Icon: AwsAlbIcon,
  },
  {
    id: 'nat',
    label: 'NAT Gateway',
    sublabel: 'single · private egress',
    x: 568,
    y: 230,
    w: 142,
    h: 54,
    accent: '#8C4FFF',
    Icon: AwsNatIcon,
  },
  {
    id: 'jenkins',
    label: 'Jenkins (EC2)',
    sublabel: 't3.small · build + push',
    x: 742,
    y: 230,
    w: 170,
    h: 54,
    accent: '#ED7100',
    Icon: AwsEc2JenkinsIcon,
  },

  // EKS namespace: pulsecheck
  {
    id: 'frontend',
    label: 'frontend',
    sublabel: 'Nginx + React · :80',
    x: 274,
    y: 382,
    w: 152,
    h: 50,
    accent: '#0EA5E9',
    Icon: ReactIcon,
  },
  {
    id: 'api',
    label: 'api',
    sublabel: 'FastAPI · :8000',
    x: 444,
    y: 382,
    w: 146,
    h: 50,
    accent: '#059669',
    Icon: FastApiIcon,
  },
  {
    id: 'worker',
    label: 'worker',
    sublabel: 'SQS consumer',
    x: 608,
    y: 382,
    w: 146,
    h: 50,
    accent: '#0284C7',
    Icon: DockerIcon,
  },
  {
    id: 'db-migrate',
    label: 'db-migrate',
    sublabel: 'ArgoCD PreSync Job',
    x: 772,
    y: 382,
    w: 162,
    h: 50,
    accent: '#336791',
    Icon: PostgresMigrateIcon,
  },
  {
    id: 'irsa',
    label: 'ServiceAccount (IRSA) + ConfigMap',
    sublabel: 'temporary AWS credentials · zero static keys',
    x: 274,
    y: 440,
    w: 356,
    h: 28,
    accent: '#326CE5',
    Icon: AwsEksK8sIcon,
  },

  // EKS lower namespaces
  {
    id: 'lb-controller',
    label: 'AWS LB Controller',
    sublabel: 'Ingress to ALB',
    x: 278,
    y: 510,
    w: 160,
    h: 48,
    accent: '#326CE5',
    Icon: AwsEksK8sIcon,
  },
  {
    id: 'argocd',
    label: 'ArgoCD',
    sublabel: 'auto sync (GitOps)',
    x: 478,
    y: 510,
    w: 152,
    h: 48,
    accent: '#EA580C',
    Icon: ArgoCdIcon,
  },
  {
    id: 'prometheus',
    label: 'Prometheus',
    sublabel: 'ServiceMonitor',
    x: 670,
    y: 510,
    w: 128,
    h: 48,
    accent: '#E6522C',
    Icon: PrometheusIcon,
  },
  {
    id: 'grafana',
    label: 'Grafana',
    sublabel: 'API Overview',
    x: 814,
    y: 510,
    w: 120,
    h: 48,
    accent: '#F97316',
    Icon: GrafanaIcon,
  },

  // Private DB Subnets
  {
    id: 'rds',
    label: 'RDS PostgreSQL',
    sublabel: 'db.t3.micro · :5432 · EKS',
    x: 494,
    y: 618,
    w: 208,
    h: 52,
    accent: '#3B48CC',
    Icon: AwsRdsIcon,
  },

  // Right external AWS services
  {
    id: 'ecr',
    label: 'ECR',
    sublabel: 'api, worker, frontend',
    x: 1052,
    y: 230,
    w: 168,
    h: 54,
    accent: '#ED7100',
    Icon: AwsEcrIcon,
  },
  {
    id: 'sqs',
    label: 'SQS',
    sublabel: 'pulsecheck-03-checks',
    x: 1052,
    y: 320,
    w: 168,
    h: 52,
    accent: '#E7157B',
    Icon: AwsSqsIcon,
  },
  {
    id: 'sqs-dlq',
    label: 'SQS DLQ',
    sublabel: 'after 5 fails',
    x: 1052,
    y: 394,
    w: 168,
    h: 50,
    accent: '#BE123C',
    Icon: AwsSqsDlqIcon,
  },
  {
    id: 'sns',
    label: 'SNS',
    sublabel: 'pulsecheck-03-alerts',
    x: 1052,
    y: 472,
    w: 166,
    h: 52,
    accent: '#E7157B',
    Icon: AwsSnsIcon,
  },
  {
    id: 'email',
    label: 'Email',
    sublabel: 'alert / recovered',
    x: 1052,
    y: 548,
    w: 166,
    h: 48,
    accent: '#E11D48',
    Icon: EmailIcon,
  },
  {
    id: 'secrets',
    label: 'Secrets Manager',
    sublabel: 'pulsecheck_03/prod',
    x: 1052,
    y: 620,
    w: 166,
    h: 52,
    accent: '#DD344C',
    Icon: AwsSecretsManagerIcon,
  },
];

const NODE_MAP = Object.fromEntries(NODES.map((n) => [n.id, n])) as Record<NodeId, DiagramNode>;

const EDGES: DiagramEdge[] = [
  // IaC
  {
    id: 'tf-aws',
    from: 'terraform',
    to: 'alb',
    d: 'M 594 66 L 594 84',
    category: 'iac',
    label: 'provision',
    labelX: 602,
    labelY: 79,
    steps: [2],
  },
  {
    id: 'ansible-jenkins',
    from: 'ansible',
    to: 'jenkins',
    d: 'M 751 66 L 751 188 L 827 188 L 827 230',
    category: 'iac',
    label: 'SSM setup',
    labelX: 758,
    labelY: 183,
    dashed: true,
    steps: [2],
  },

  // User Traffic
  {
    id: 'users-igw',
    from: 'users',
    to: 'igw',
    d: 'M 162 257 L 248 257',
    category: 'user',
    label: 'HTTP',
    labelX: 194,
    labelY: 250,
    steps: [3],
  },
  {
    id: 'igw-alb',
    from: 'igw',
    to: 'alb',
    d: 'M 360 257 L 394 257',
    category: 'user',
    label: ':80',
    labelX: 369,
    labelY: 250,
    steps: [3],
  },
  {
    id: 'alb-frontend',
    from: 'alb',
    to: 'frontend',
    d: 'M 432 284 L 432 326 L 350 326 L 350 382',
    category: 'user',
    label: '/',
    labelX: 374,
    labelY: 321,
    steps: [4],
  },
  {
    id: 'alb-api',
    from: 'alb',
    to: 'api',
    d: 'M 488 284 L 488 326 L 517 326 L 517 382',
    category: 'user',
    label: '/api/*',
    labelX: 494,
    labelY: 321,
    steps: [4],
  },
  {
    id: 'lbc-alb',
    from: 'lb-controller',
    to: 'alb',
    d: 'M 278 534 L 222 534 L 222 296 L 412 296 L 412 284',
    category: 'user',
    label: 'manages',
    labelX: 226,
    labelY: 422,
    dashed: true,
    steps: [3, 4],
  },

  // Scheduled check & App flow
  {
    id: 'eb-lambda',
    from: 'eventbridge',
    to: 'lambda',
    d: 'M 420 134 L 452 134',
    category: 'app',
    label: '1m',
    labelX: 429,
    labelY: 127,
    steps: [5],
  },
  {
    id: 'lambda-alb',
    from: 'lambda',
    to: 'alb',
    d: 'M 521 160 L 521 200 L 466 200 L 466 230',
    category: 'app',
    label: 'POST dispatch',
    labelX: 472,
    labelY: 194,
    steps: [5],
  },
  {
    id: 'api-sqs',
    from: 'api',
    to: 'sqs',
    d: 'M 536 382 L 536 350 L 1052 350',
    category: 'app',
    label: 'send job',
    labelX: 736,
    labelY: 344,
    steps: [6],
  },
  {
    id: 'sqs-worker',
    from: 'sqs',
    to: 'worker',
    d: 'M 1052 362 L 681 362 L 681 382',
    category: 'app',
    label: 'consume',
    labelX: 688,
    labelY: 374,
    steps: [6],
  },
  {
    id: 'api-rds',
    from: 'api',
    to: 'rds',
    d: 'M 576 432 L 576 462 L 656 462 L 656 592 L 610 592 L 610 618',
    category: 'app',
    label: '5432',
    labelX: 620,
    labelY: 606,
    steps: [7],
  },
  {
    id: 'worker-rds',
    from: 'worker',
    to: 'rds',
    d: 'M 656 432 L 656 592 L 610 592 L 610 618',
    category: 'app',
    steps: [7],
  },

  // Alerts & DLQ
  {
    id: 'sqs-dlq',
    from: 'sqs',
    to: 'sqs-dlq',
    d: 'M 1135 372 L 1135 394',
    category: 'monitoring',
    steps: [8],
  },
  {
    id: 'worker-sns',
    from: 'worker',
    to: 'sns',
    d: 'M 718 432 L 718 462 L 1018 462 L 1018 498 L 1052 498',
    category: 'monitoring',
    label: 'publish alert',
    labelX: 830,
    labelY: 456,
    steps: [8],
  },
  {
    id: 'sns-email',
    from: 'sns',
    to: 'email',
    d: 'M 1135 524 L 1135 548',
    category: 'monitoring',
    steps: [8],
  },

  // Security & IRSA
  {
    id: 'secrets-irsa',
    from: 'secrets',
    to: 'irsa',
    d: 'M 1052 646 L 1002 646 L 1002 474 L 598 474 L 598 468',
    category: 'monitoring',
    label: 'read secret',
    labelX: 938,
    labelY: 639,
    dashed: true,
    steps: [9],
  },
  {
    id: 'iam-irsa',
    from: 'iam',
    to: 'irsa',
    d: 'M 903 160 L 903 196 L 976 196 L 976 474 L 598 474 L 598 468',
    category: 'monitoring',
    label: 'OIDC / IRSA',
    labelX: 912,
    labelY: 190,
    dashed: true,
    steps: [9],
  },

  // CI/CD & GitOps
  {
    id: 'dev-github',
    from: 'developer',
    to: 'github',
    d: 'M 93 408 L 93 452',
    category: 'cicd',
    label: 'git push',
    labelX: 100,
    labelY: 432,
    steps: [10],
  },
  {
    id: 'github-jenkins',
    from: 'github',
    to: 'jenkins',
    d: 'M 170 470 L 186 470 L 186 306 L 784 306 L 784 284',
    category: 'cicd',
    label: 'checkout + values.yaml commit',
    labelX: 432,
    labelY: 300,
    steps: [10],
  },
  {
    id: 'jenkins-ecr',
    from: 'jenkins',
    to: 'ecr',
    d: 'M 912 257 L 1052 257',
    category: 'cicd',
    label: 'docker push',
    labelX: 954,
    labelY: 250,
    steps: [10],
  },
  {
    id: 'argocd-github',
    from: 'github',
    to: 'argocd',
    d: 'M 170 488 L 204 488 L 204 584 L 554 584 L 554 558',
    category: 'cicd',
    label: 'watches repo',
    labelX: 356,
    labelY: 578,
    dashed: true,
    steps: [11],
  },
  {
    id: 'ecr-migrate',
    from: 'ecr',
    to: 'db-migrate',
    d: 'M 1135 284 L 1135 304 L 860 304 L 860 382',
    category: 'cicd',
    label: 'image pull',
    labelX: 1012,
    labelY: 298,
    steps: [11],
  },
  {
    id: 'argocd-migrate',
    from: 'argocd',
    to: 'db-migrate',
    d: 'M 630 534 L 648 534 L 648 474 L 854 474 L 854 432',
    category: 'cicd',
    label: 'PreSync',
    labelX: 794,
    labelY: 468,
    steps: [11],
  },
  {
    id: 'migrate-rds',
    from: 'db-migrate',
    to: 'rds',
    d: 'M 812 432 L 812 644 L 702 644',
    category: 'cicd',
    label: 'migrate',
    labelX: 740,
    labelY: 638,
    steps: [11],
  },

  // Observability
  {
    id: 'api-prometheus',
    from: 'api',
    to: 'prometheus',
    d: 'M 492 432 L 492 474 L 734 474 L 734 510',
    category: 'monitoring',
    label: 'scrape /metrics',
    labelX: 500,
    labelY: 492,
    steps: [12],
  },
  {
    id: 'grafana-prometheus',
    from: 'grafana',
    to: 'prometheus',
    d: 'M 814 534 L 798 534',
    category: 'monitoring',
    steps: [12],
  },
];

const FLOW_STEPS: FlowStep[] = [
  {
    num: 1,
    id: 'vpc-foundation',
    category: 'iac',
    title: 'Multi-AZ VPC Foundation',
    routeBadge: 'eu-west-2 (London) · VPC 10.0.0.0/16 · 2 AZs',
    description:
      'PulseCheck runs inside a dedicated VPC spanning two Availability Zones in London, separating public ingress, private EKS compute, and isolated database subnets.',
    nodes: ['igw', 'alb', 'nat', 'rds'],
    revealNodes: ['igw', 'alb', 'nat', 'rds'],
    edges: [],
    chain: [
      { id: 'igw', role: 'Public edge' },
      { id: 'alb', role: 'Public subnets' },
      { id: 'nat', role: 'Private egress' },
      { id: 'rds', role: 'DB subnets' },
    ],
  },
  {
    num: 2,
    id: 'iac-provisioning',
    category: 'iac',
    title: 'Terraform & Ansible Provisioning',
    routeBadge: 'Terraform → AWS Resources · Ansible → EC2 via SSM',
    description:
      'Terraform declaratively provisions the VPC, EKS cluster, RDS, SQS, SNS, Lambda, ECR, and IAM roles. Ansible configures the Jenkins EC2 build server over SSM.',
    nodes: ['terraform', 'ansible', 'jenkins'],
    revealNodes: ['terraform', 'ansible', 'jenkins'],
    edges: ['tf-aws', 'ansible-jenkins'],
    chain: [
      { id: 'terraform', role: 'All AWS resources' },
      { id: 'ansible', role: 'Playbooks' },
      { id: 'jenkins', role: 'CI server' },
    ],
  },
  {
    num: 3,
    id: 'user-ingress',
    category: 'user',
    title: 'User Request Arrives at IGW & ALB',
    routeBadge: 'Browser → HTTP :80 → IGW → ALB',
    description:
      'A user opens PulseCheck in the browser. Traffic enters through the Internet Gateway and reaches the internet-facing Application Load Balancer managed by AWS LB Controller.',
    nodes: ['users', 'igw', 'alb', 'lb-controller'],
    revealNodes: ['users', 'igw', 'alb', 'lb-controller'],
    edges: ['users-igw', 'igw-alb', 'lbc-alb'],
    chain: [
      { id: 'users', role: 'HTTP request' },
      { id: 'igw', role: 'Gateway' },
      { id: 'alb', role: 'Load Balancer' },
      { id: 'lb-controller', role: 'Ingress sync' },
    ],
  },
  {
    num: 4,
    id: 'eks-routing',
    category: 'user',
    title: 'ALB Routes to EKS Frontend & API',
    routeBadge: 'ALB / → frontend :80 · /api/* → FastAPI :8000',
    description:
      'Path-based rules route UI requests (/) to the Nginx + React frontend pod and API calls (/api/*) to the FastAPI backend inside private EKS app subnets.',
    nodes: ['alb', 'frontend', 'api', 'lb-controller'],
    revealNodes: ['frontend', 'api'],
    edges: ['alb-frontend', 'alb-api'],
    chain: [
      { id: 'alb', role: 'Path routing' },
      { id: 'frontend', role: '/ (React)' },
      { id: 'api', role: '/api/* (FastAPI)' },
    ],
  },
  {
    num: 5,
    id: 'eventbridge-dispatch',
    category: 'app',
    title: 'Scheduled Health Check Dispatch',
    routeBadge: 'EventBridge (1 min) → Lambda → POST /dispatch → ALB',
    description:
      'Every minute, Amazon EventBridge invokes the dispatcher Lambda function, which sends a signed POST dispatch call through the ALB to trigger scheduled checks.',
    nodes: ['eventbridge', 'lambda', 'alb'],
    revealNodes: ['eventbridge', 'lambda'],
    edges: ['eb-lambda', 'lambda-alb'],
    chain: [
      { id: 'eventbridge', role: 'rate(1 min)' },
      { id: 'lambda', role: 'dispatcher' },
      { id: 'alb', role: 'POST dispatch' },
    ],
  },
  {
    num: 6,
    id: 'sqs-async',
    category: 'app',
    title: 'Async Queue Processing via SQS',
    routeBadge: 'api → SQS pulsecheck-03-checks → worker',
    description:
      'Rather than blocking HTTP requests, the FastAPI backend enqueues monitoring jobs into Amazon SQS. The dedicated EKS worker pod polls and processes checks asynchronously.',
    nodes: ['api', 'sqs', 'worker'],
    revealNodes: ['sqs', 'worker'],
    edges: ['api-sqs', 'sqs-worker'],
    chain: [
      { id: 'api', role: 'Enqueue job' },
      { id: 'sqs', role: 'Message queue' },
      { id: 'worker', role: 'SQS consumer' },
    ],
  },
  {
    num: 7,
    id: 'rds-write',
    category: 'app',
    title: 'Persist State to RDS PostgreSQL',
    routeBadge: 'api & worker → RDS PostgreSQL :5432',
    description:
      'Check results, monitor definitions, and incident history are written over port 5432 to RDS PostgreSQL isolated inside private DB subnets accessible only from EKS nodes.',
    nodes: ['api', 'worker', 'rds'],
    revealNodes: ['rds'],
    edges: ['api-rds', 'worker-rds'],
    chain: [
      { id: 'api', role: 'CRUD queries' },
      { id: 'worker', role: 'Check results' },
      { id: 'rds', role: 'PostgreSQL :5432' },
    ],
  },
  {
    num: 8,
    id: 'sns-alerts-dlq',
    category: 'monitoring',
    title: 'SNS Alerts, Email & SQS DLQ',
    routeBadge: 'worker → SNS → Email · SQS → DLQ (5 fails)',
    description:
      'When an endpoint goes down or recovers, the worker publishes an alert to Amazon SNS for email delivery. Poison messages failing 5 receives isolate into the SQS DLQ.',
    nodes: ['worker', 'sns', 'email', 'sqs', 'sqs-dlq'],
    revealNodes: ['sns', 'email', 'sqs-dlq'],
    edges: ['worker-sns', 'sns-email', 'sqs-dlq'],
    chain: [
      { id: 'worker', role: 'Publish alert' },
      { id: 'sns', role: 'Topic fanout' },
      { id: 'email', role: 'Alert email' },
      { id: 'sqs-dlq', role: 'Dead letters' },
    ],
  },
  {
    num: 9,
    id: 'irsa-secrets',
    category: 'monitoring',
    title: 'Secrets Manager & IRSA Security',
    routeBadge: 'IAM + OIDC → ServiceAccount → Secrets Manager',
    description:
      'Database credentials and API keys live in AWS Secrets Manager. Pods assume temporary IAM roles via OIDC (IRSA) — zero static AWS access keys stored anywhere.',
    nodes: ['iam', 'irsa', 'secrets'],
    revealNodes: ['iam', 'irsa', 'secrets'],
    edges: ['iam-irsa', 'secrets-irsa'],
    chain: [
      { id: 'iam', role: 'OIDC provider' },
      { id: 'irsa', role: 'Pod role' },
      { id: 'secrets', role: 'DB URL & keys' },
    ],
  },
  {
    num: 10,
    id: 'ci-jenkins-ecr',
    category: 'cicd',
    title: 'Git Push → Jenkins Build → ECR',
    routeBadge: 'Developer → GitHub → Jenkins → ECR (immutable tags)',
    description:
      'Pushing code to GitHub triggers Jenkins on EC2 to build and scan Docker images for frontend, api, and worker, push immutable tags to ECR, and commit the new tag to Helm values.yaml.',
    nodes: ['developer', 'github', 'jenkins', 'ecr'],
    revealNodes: ['developer', 'github', 'jenkins', 'ecr'],
    edges: ['dev-github', 'github-jenkins', 'jenkins-ecr'],
    chain: [
      { id: 'developer', role: 'git push' },
      { id: 'github', role: 'Code + Helm' },
      { id: 'jenkins', role: 'Build & commit' },
      { id: 'ecr', role: 'Image registry' },
    ],
  },
  {
    num: 11,
    id: 'gitops-argocd',
    category: 'cicd',
    title: 'ArgoCD GitOps Sync & DB Migrate',
    routeBadge: 'GitHub values.yaml → ArgoCD → db-migrate → EKS',
    description:
      'ArgoCD continuously watches the repo, detects the updated values.yaml tag, runs the db-migrate PreSync job against RDS, and rolls out updated pods pulling images from ECR.',
    nodes: ['github', 'argocd', 'ecr', 'db-migrate', 'rds'],
    revealNodes: ['argocd', 'db-migrate'],
    edges: ['argocd-github', 'argocd-migrate', 'ecr-migrate', 'migrate-rds'],
    chain: [
      { id: 'github', role: 'values.yaml' },
      { id: 'argocd', role: 'Auto sync' },
      { id: 'db-migrate', role: 'PreSync job' },
      { id: 'ecr', role: 'Pull image' },
    ],
  },
  {
    num: 12,
    id: 'observability',
    category: 'monitoring',
    title: 'Prometheus Metrics & Grafana',
    routeBadge: 'api /metrics → Prometheus → Grafana Dashboard',
    description:
      'Prometheus discovers and scrapes FastAPI /metrics via ServiceMonitor. Grafana visualizes live latency, error rates, and uptime health on the API Overview dashboard.',
    nodes: ['api', 'prometheus', 'grafana'],
    revealNodes: ['prometheus', 'grafana'],
    edges: ['api-prometheus', 'grafana-prometheus'],
    chain: [
      { id: 'api', role: '/metrics' },
      { id: 'prometheus', role: 'ServiceMonitor' },
      { id: 'grafana', role: 'API Overview' },
    ],
  },
];

const FILTER_OPTIONS: { id: FilterMode; label: string; dotColor?: string }[] = [
  { id: 'all', label: 'Full Flow (1–12)' },
  { id: 'user', label: 'User Request', dotColor: '#2563EB' },
  { id: 'app', label: 'Check & Queue', dotColor: '#EA580C' },
  { id: 'cicd', label: 'CI/CD & GitOps', dotColor: '#16A34A' },
  { id: 'monitoring', label: 'Alerts & Metrics', dotColor: '#DB2777' },
  { id: 'iac', label: 'IaC Setup', dotColor: '#7C3AED' },
];

export default function PulseCheckFlowAnimator() {
  const [viewMode, setViewMode] = useState<ViewMode>('animated');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [stepCursor, setStepCursor] = useState(2); // Start on User Request (step 3) so the user immediately sees live ingress!
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState<1 | 1.5 | 2>(1);

  const visibleSteps = useMemo(() => {
    if (filterMode === 'all') return FLOW_STEPS;
    return FLOW_STEPS.filter((s) => s.category === filterMode);
  }, [filterMode]);

  const safeCursor = Math.min(stepCursor, Math.max(0, visibleSteps.length - 1));
  const activeStep = visibleSteps[safeCursor] ?? FLOW_STEPS[0];
  const activeMeta = CATEGORY_META[activeStep.category];

  // Switch filter cleanly and start playing that track from its first step
  const handleSelectFilter = (next: FilterMode) => {
    setFilterMode(next);
    setStepCursor(0);
    setIsPlaying(true);
  };

  // Playback timer
  useEffect(() => {
    if (!isPlaying || viewMode !== 'animated') return;
    const durationMs = Math.round(3400 / speed);
    const timer = window.setInterval(() => {
      setStepCursor((prev) => (prev + 1) % visibleSteps.length);
    }, durationMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, speed, visibleSteps.length, viewMode]);

  // Which nodes are revealed so far in the journey?
  const activeNodeSet = useMemo(() => new Set(activeStep.nodes), [activeStep]);
  const activeEdgeSet = useMemo(() => new Set(activeStep.edges), [activeStep]);

  const handleNodeClick = (nodeId: NodeId) => {
    const matchIndex = visibleSteps.findIndex((s) => s.nodes.includes(nodeId));
    if (matchIndex !== -1) {
      setStepCursor(matchIndex);
      setIsPlaying(false);
      return;
    }
    const allMatchIndex = FLOW_STEPS.findIndex((s) => s.nodes.includes(nodeId));
    if (allMatchIndex !== -1) {
      setFilterMode('all');
      setStepCursor(allMatchIndex);
      setIsPlaying(false);
    }
  };

  const handlePrev = () => {
    setIsPlaying(false);
    setStepCursor((prev) => (prev - 1 + visibleSteps.length) % visibleSteps.length);
  };

  const handleNext = () => {
    setIsPlaying(false);
    setStepCursor((prev) => (prev + 1) % visibleSteps.length);
  };

  const handleReset = () => {
    setStepCursor(0);
    setIsPlaying(true);
  };

  const packetDur = `${(2.0 / speed).toFixed(2)}s`;

  return (
    <div className="bg-white rounded-2xl border border-[#DFE3EA] overflow-hidden">
      {/* Toolbar Header */}
      <div className="px-5 py-4 border-b border-[#DFE3EA] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <p className="text-xs font-medium text-[#1D4ED8] flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-[#1D4ED8]" />
            PulseCheck 03 · Interactive Low-Level Architecture Flow
          </p>
          <h3 className="text-base sm:text-lg font-bold text-[#0F1419] tracking-tight">
            Animated AWS EKS Request & Delivery Diagram
          </h3>
        </div>

        {/* View Mode Switcher */}
        <div className="inline-flex items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg self-start lg:self-auto">
          {(
            [
              { id: 'animated', label: 'Animated Flow' },
              { id: 'lld', label: 'Original LLD' },
              { id: 'annotated', label: 'Annotated Flow' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setViewMode(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 cursor-pointer ${
                viewMode === tab.id
                  ? 'bg-white text-[#0F1419] shadow-xs font-semibold'
                  : 'text-[#434C59] hover:text-[#0F1419]'
              }`}
            >
              {tab.id !== 'animated' && <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {viewMode === 'lld' && (
        <div className="p-4 sm:p-6 bg-[#F9FAFB]">
          <div className="rounded-xl border border-[#DFE3EA] bg-white overflow-hidden">
            <img
              src="assets/aistudio/PulseCheck_03_LLD_216acb36.png"
              alt="Original PulseCheck 03 Low Level Architecture Diagram"
              className="w-full h-auto block"
            />
          </div>
        </div>
      )}

      {viewMode === 'annotated' && (
        <div className="p-4 sm:p-6 bg-[#F9FAFB]">
          <div className="rounded-xl border border-[#DFE3EA] bg-white overflow-hidden">
            <img
              src="assets/aistudio/PulseCheck_03_LLD_ANLATIM_c907937e.png"
              alt="Annotated PulseCheck 03 EKS Architecture Flow"
              className="w-full h-auto block"
            />
          </div>
        </div>
      )}

      {viewMode === 'animated' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Controls & Flow Filters */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
            {/* Flow Filters */}
            <div className="flex flex-wrap items-center gap-1.5">
              {FILTER_OPTIONS.map((opt) => {
                const selected = filterMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectFilter(opt.id)}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                      selected
                        ? 'bg-[#0F1419] text-white border-[#0F1419]'
                        : 'bg-white text-[#434C59] border-[#DFE3EA] hover:border-[#9AA3B2] hover:text-[#0F1419]'
                    }`}
                  >
                    {opt.dotColor && (
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: selected ? '#FFFFFF' : opt.dotColor }}
                        aria-hidden="true"
                      />
                    )}
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* Playback Controls */}
            <div className="flex items-center gap-2 self-start xl:self-auto">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous flow step"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#DFE3EA] text-[#0F1419] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3 h-8 rounded-lg text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    Play
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next flow step"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#DFE3EA] text-[#0F1419] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Restart animation"
                title="Restart"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#DFE3EA] text-[#434C59] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setSpeed((prev) => (prev === 1 ? 1.5 : prev === 1.5 ? 2 : 1))}
                title="Change playback speed"
                className="px-2.5 h-8 rounded-lg border border-[#DFE3EA] text-xs font-mono font-medium text-[#434C59] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors cursor-pointer"
              >
                {speed}x
              </button>
            </div>
          </div>

          {/* Synchronized Step Narrator + Active AWS Service Icon Trail */}
          <div
            className="rounded-xl border p-4 transition-colors"
            style={{ backgroundColor: activeMeta.softBg, borderColor: activeMeta.border }}
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="space-y-1 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold text-white"
                    style={{ backgroundColor: activeMeta.color }}
                  >
                    Step {String(activeStep.num).padStart(2, '0')} / 12
                  </span>
                  <span
                    className="text-xs font-semibold"
                    style={{ color: activeMeta.text }}
                  >
                    {activeMeta.label}
                  </span>
                  <span className="text-xs font-mono text-[#434C59] bg-white/80 px-2 py-0.5 rounded border border-black/8">
                    {activeStep.routeBadge}
                  </span>
                </div>
                <h4 className="text-sm sm:text-base font-bold text-[#0F1419]">
                  {activeStep.title}
                </h4>
                <p className="text-xs sm:text-[13px] text-[#333C49] leading-relaxed">
                  {activeStep.description}
                </p>
              </div>

              {/* Active AWS Service Icons popping in as the flow advances */}
              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                {activeStep.chain.map((entry, idx) => {
                  const node = NODE_MAP[entry.id];
                  const Icon = node.Icon;
                  return (
                    <React.Fragment key={`${activeStep.id}-${entry.id}`}>
                      <div
                        className="chip-pop flex items-center gap-2 bg-white border rounded-lg px-2.5 py-1.5 shadow-2xs"
                        style={{
                          borderColor: activeMeta.border,
                          animationDelay: `${idx * 70}ms`,
                        }}
                      >
                        <Icon className="w-5 h-5 shrink-0" />
                        <div className="leading-tight">
                          <div className="text-[11px] font-bold text-[#0F1419] whitespace-nowrap">
                            {node.label}
                          </div>
                          {entry.role && (
                            <div className="text-[10px] text-[#646E7D] whitespace-nowrap">
                              {entry.role}
                            </div>
                          )}
                        </div>
                      </div>
                      {idx < activeStep.chain.length - 1 && (
                        <ChevronRight
                          className="w-3.5 h-3.5 shrink-0"
                          style={{ color: activeMeta.color }}
                          aria-hidden="true"
                        />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Interactive SVG Architecture Canvas */}
          <div className="rounded-xl border border-[#DFE3EA] bg-[#FBFBFD] overflow-x-auto">
            <svg
              viewBox="0 0 1240 738"
              className="w-full min-w-[920px] h-auto block select-none"
              role="img"
              aria-label="Animated PulseCheck 03 AWS EKS low-level architecture diagram"
            >
              <defs>
                {Object.entries(CATEGORY_META).map(([key, meta]) => (
                  <marker
                    key={key}
                    id={`arrow-${key}`}
                    markerWidth="7"
                    markerHeight="7"
                    refX="6"
                    refY="3.5"
                    orient="auto"
                  >
                    <path d="M 0 0 L 7 3.5 L 0 7 z" fill={meta.color} />
                  </marker>
                ))}
                <marker
                  id="arrow-muted"
                  markerWidth="6"
                  markerHeight="6"
                  refX="5"
                  refY="3"
                  orient="auto"
                >
                  <path d="M 0 0 L 6 3 L 0 6 z" fill="#C4CBD6" />
                </marker>
                <filter id="packet-glow" x="-80%" y="-80%" width="260%" height="260%">
                  <feGaussianBlur stdDeviation="2.8" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Soft dot grid background */}
              <rect x="0" y="0" width="1240" height="738" fill="#FBFBFD" />

              {/* AWS Cloud Region Container */}
              <rect
                x="196"
                y="84"
                width="828"
                height="634"
                rx="10"
                fill="#FFFFFF"
                stroke="#00A4A6"
                strokeWidth="1.6"
                strokeDasharray="6 4"
              />
              <g transform="translate(208, 92)">
                <svg x="0" y="0" width="16" height="16" viewBox="0 0 16 16">
                  <AwsRegionFlagIcon className="w-4 h-4" />
                </svg>
                <text
                  x="22"
                  y="13"
                  fontSize="12"
                  fontWeight="700"
                  fill="#0F766E"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  AWS Cloud · eu-west-2 (London)
                </text>
              </g>

              {/* VPC Container */}
              <rect
                x="214"
                y="178"
                width="792"
                height="522"
                rx="10"
                fill="#FAFAFF"
                stroke="#8C4FFF"
                strokeWidth="2"
              />
              <g transform="translate(226, 184)">
                <svg x="0" y="0" width="16" height="16" viewBox="0 0 16 16">
                  <AwsVpcIcon className="w-4 h-4" />
                </svg>
                <text
                  x="22"
                  y="12"
                  fontSize="11.5"
                  fontWeight="700"
                  fill="#6D28D9"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  VPC 10.0.0.0/16 · 2 Availability Zones
                </text>
              </g>

              {/* Public Subnets */}
              <rect
                x="232"
                y="206"
                width="756"
                height="94"
                rx="8"
                fill="#F2F8E9"
                stroke="#7AA116"
                strokeWidth="1.4"
              />
              <text
                x="246"
                y="221"
                fontSize="10.5"
                fontWeight="600"
                fill="#4D7C0F"
                fontFamily="IBM Plex Mono, monospace"
              >
                Public subnets: 10.0.1.0/24, 10.0.2.0/24
              </text>

              {/* Private App Subnets */}
              <rect
                x="232"
                y="314"
                width="756"
                height="268"
                rx="8"
                fill="#ECF8F8"
                stroke="#00A4A6"
                strokeWidth="1.4"
              />
              <text
                x="246"
                y="329"
                fontSize="10.5"
                fontWeight="600"
                fill="#0F766E"
                fontFamily="IBM Plex Mono, monospace"
              >
                Private app subnets: 10.0.11.0/24, 10.0.12.0/24
              </text>

              {/* EKS Cluster Box */}
              <rect
                x="248"
                y="338"
                width="724"
                height="232"
                rx="8"
                fill="#FFFFFF"
                stroke="#ED7100"
                strokeWidth="1.7"
              />
              <g transform="translate(260, 342)">
                <svg x="0" y="0" width="16" height="16" viewBox="0 0 16 16">
                  <AwsEksK8sIcon className="w-4 h-4" />
                </svg>
                <text
                  x="22"
                  y="12"
                  fontSize="10.8"
                  fontWeight="700"
                  fill="#C2410C"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  EKS 1.32: pulsecheck-03-eks (2 × t3.medium)
                </text>
              </g>

              {/* namespace: pulsecheck */}
              <rect
                x="262"
                y="362"
                width="696"
                height="112"
                rx="7"
                fill="#F8FAFC"
                stroke="#CBD5E1"
                strokeWidth="1.2"
              />
              <text
                x="274"
                y="376"
                fontSize="10"
                fontWeight="600"
                fill="#475569"
                fontFamily="IBM Plex Mono, monospace"
              >
                namespace: pulsecheck
              </text>

              {/* Lower namespace boxes */}
              <rect
                x="262"
                y="486"
                width="192"
                height="78"
                rx="7"
                fill="#F8FAFC"
                stroke="#CBD5E1"
                strokeWidth="1.2"
              />
              <text
                x="274"
                y="501"
                fontSize="10"
                fontWeight="600"
                fill="#475569"
                fontFamily="IBM Plex Mono, monospace"
              >
                namespace: kube-system
              </text>

              <rect
                x="466"
                y="486"
                width="176"
                height="78"
                rx="7"
                fill="#F0FDF4"
                stroke="#86EFAC"
                strokeWidth="1.2"
              />
              <text
                x="478"
                y="501"
                fontSize="10"
                fontWeight="600"
                fill="#15803D"
                fontFamily="IBM Plex Mono, monospace"
              >
                namespace: argocd
              </text>

              <rect
                x="654"
                y="486"
                width="304"
                height="78"
                rx="7"
                fill="#FDF2F8"
                stroke="#F9A8D4"
                strokeWidth="1.2"
              />
              <text
                x="666"
                y="501"
                fontSize="10"
                fontWeight="600"
                fill="#BE185D"
                fontFamily="IBM Plex Mono, monospace"
              >
                namespace: monitoring
              </text>

              {/* Private DB Subnets */}
              <rect
                x="232"
                y="596"
                width="756"
                height="90"
                rx="8"
                fill="#F3F0FF"
                stroke="#8C4FFF"
                strokeWidth="1.4"
              />
              <text
                x="246"
                y="611"
                fontSize="10.5"
                fontWeight="600"
                fill="#6D28D9"
                fontFamily="IBM Plex Mono, monospace"
              >
                Private DB subnets: 10.0.21.0/24, 10.0.22.0/24
              </text>

              {/* Inactive Edges (rendered underneath) */}
              {EDGES.filter((e) => !activeEdgeSet.has(e.id)).map((edge) => (
                <path
                  key={`bg-${edge.id}`}
                  d={edge.d}
                  fill="none"
                  stroke="#CBD5E1"
                  strokeWidth="1.4"
                  strokeDasharray={edge.dashed ? '4 4' : undefined}
                  markerEnd="url(#arrow-muted)"
                  opacity={filterMode === 'all' || edge.category === filterMode ? 0.55 : 0.18}
                />
              ))}

              {/* Active Animated Edges + Moving Packet Dots */}
              {EDGES.filter((e) => activeEdgeSet.has(e.id)).map((edge, idx) => {
                const meta = CATEGORY_META[edge.category];
                return (
                  <g key={`active-${activeStep.id}-${edge.id}`}>
                    {/* Soft glow backing */}
                    <path
                      d={edge.d}
                      fill="none"
                      stroke={meta.color}
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      opacity="0.16"
                    />
                    {/* Animated dashed stroke */}
                    <path
                      d={edge.d}
                      fill="none"
                      stroke={meta.color}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={isPlaying ? 'flow-edge-active' : undefined}
                      strokeDasharray={edge.dashed ? '6 5' : undefined}
                      markerEnd={`url(#arrow-${edge.category})`}
                    />
                    {/* Moving AWS Request Packet */}
                    {isPlaying && (
                      <circle r="4.5" fill={meta.color} filter="url(#packet-glow)">
                        <animateMotion
                          dur={packetDur}
                          begin={`${(idx * 0.28).toFixed(2)}s`}
                          repeatCount="indefinite"
                          path={edge.d}
                        />
                      </circle>
                    )}
                    {/* Edge Label */}
                    {edge.label && edge.labelX !== undefined && edge.labelY !== undefined && (
                      <g>
                        <rect
                          x={edge.labelX - 3}
                          y={edge.labelY - 10}
                          width={edge.label.length * 6.2 + 8}
                          height={14}
                          rx="3"
                          fill="#FFFFFF"
                          stroke={meta.border}
                          strokeWidth="0.9"
                        />
                        <text
                          x={edge.labelX + 1}
                          y={edge.labelY}
                          fontSize="9.5"
                          fontWeight="600"
                          fill={meta.text}
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {edge.label}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Nodes */}
              {NODES.map((node) => {
                const isActive = activeNodeSet.has(node.id);
                const Icon = node.Icon;
                const isWideBar = node.id === 'irsa';
                const nodeOpacity = isActive ? 1 : 0.44;
                const strokeColor = isActive ? activeMeta.color : node.accent;

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    opacity={nodeOpacity}
                    onClick={() => handleNodeClick(node.id)}
                    style={{
                      cursor: 'pointer',
                      transition: 'opacity 280ms ease',
                    }}
                  >
                    {/* Active halo ring */}
                    {isActive && (
                      <rect
                        x="-4"
                        y="-4"
                        width={node.w + 8}
                        height={node.h + 8}
                        rx="11"
                        fill="none"
                        stroke={activeMeta.color}
                        strokeWidth="2.2"
                        className={isPlaying ? 'node-halo-active' : undefined}
                      />
                    )}

                    {/* Node Card */}
                    <rect
                      x="0"
                      y="0"
                      width={node.w}
                      height={node.h}
                      rx="8"
                      fill="#FFFFFF"
                      stroke={strokeColor}
                      strokeWidth={isActive ? '2.2' : '1.3'}
                    />

                    {/* Icon + Copy */}
                    {isWideBar ? (
                      <>
                        <svg x="8" y="5" width="18" height="18" viewBox="0 0 18 18">
                          <Icon className="w-[18px] h-[18px]" />
                        </svg>
                        <text
                          x="32"
                          y="18"
                          fontSize="10"
                          fontWeight="700"
                          fill="#0F1419"
                          fontFamily="Plus Jakarta Sans, sans-serif"
                        >
                          {node.label}
                        </text>
                        <text
                          x="220"
                          y="17.5"
                          fontSize="9"
                          fill="#646E7D"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          · no static keys
                        </text>
                      </>
                    ) : (
                      <>
                        <svg
                          x="9"
                          y={Math.round((node.h - 28) / 2)}
                          width="28"
                          height="28"
                          viewBox="0 0 28 28"
                        >
                          <Icon className="w-7 h-7" />
                        </svg>
                        <text
                          x="44"
                          y={Math.round(node.h / 2) - 2}
                          fontSize="11.2"
                          fontWeight="700"
                          fill="#0F1419"
                          fontFamily="Plus Jakarta Sans, sans-serif"
                        >
                          {node.label}
                        </text>
                        <text
                          x="44"
                          y={Math.round(node.h / 2) + 11}
                          fontSize="8.9"
                          fill="#646E7D"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {node.sublabel}
                        </text>
                      </>
                    )}

                    {/* Active Step Number Badge on Primary Nodes */}
                    {isActive && (
                      <g transform={`translate(${node.w - 10}, -6)`}>
                        <circle r="9" fill={activeMeta.color} stroke="#FFFFFF" strokeWidth="1.5" />
                        <text
                          textAnchor="middle"
                          y="3.5"
                          fontSize="9"
                          fontWeight="700"
                          fill="#FFFFFF"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {activeStep.num}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Small Legend inside SVG bottom-left outside VPC */}
              <g transform="translate(22, 548)">
                <text
                  x="0"
                  y="0"
                  fontSize="10"
                  fontWeight="700"
                  fill="#0F1419"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  FLOW LEGEND
                </text>
                {(['user', 'app', 'cicd', 'monitoring', 'iac'] as FlowCategory[]).map((cat, i) => (
                  <g key={cat} transform={`translate(0, ${16 + i * 20})`}>
                    <line
                      x1="0"
                      y1="0"
                      x2="24"
                      y2="0"
                      stroke={CATEGORY_META[cat].color}
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <text
                      x="32"
                      y="3.5"
                      fontSize="10"
                      fontWeight="500"
                      fill="#434C59"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {CATEGORY_META[cat].label}
                    </text>
                  </g>
                ))}
                <text
                  x="0"
                  y="132"
                  fontSize="9"
                  fill="#646E7D"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  Click any service to jump
                </text>
              </g>
            </svg>
          </div>

          {/* Interactive Step Progress Strip */}
          <div className="flex flex-wrap items-center gap-1.5">
            {visibleSteps.map((step, idx) => {
              const isCurrent = idx === safeCursor;
              const meta = CATEGORY_META[step.category];
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => {
                    setStepCursor(idx);
                    setIsPlaying(false);
                  }}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                    isCurrent
                      ? 'text-white border-transparent shadow-2xs'
                      : 'bg-white text-[#434C59] border-[#DFE3EA] hover:border-[#9AA3B2] hover:text-[#0F1419]'
                  }`}
                  style={isCurrent ? { backgroundColor: meta.color } : undefined}
                >
                  <span className="font-mono font-semibold">
                    {String(step.num).padStart(2, '0')}
                  </span>
                  <span className="hidden sm:inline">{step.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
