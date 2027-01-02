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
  AwsAlbIcon,
  AwsCloudFormationIcon,
  AwsCloudWatchIcon,
  AwsEcrIcon,
  AwsEcsIcon,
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
  IconProps,
  ReactIcon,
  UsersIcon,
} from './AwsIcons';

type FlowCategory = 'user' | 'app' | 'monitoring' | 'iac';
type FilterMode = 'all' | FlowCategory;
type ViewMode = 'animated' | 'lld' | 'annotated';

type NodeId =
  | 'users'
  | 'developer'
  | 'cloudformation'
  | 'eventbridge'
  | 'lambda'
  | 'igw'
  | 'alb'
  | 'nat'
  | 'frontend'
  | 'api'
  | 'worker'
  | 'iam-role'
  | 'rds'
  | 'ecr'
  | 'sqs'
  | 'sqs-dlq'
  | 'sns'
  | 'email'
  | 'secrets'
  | 'cloudwatch';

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
}

interface FlowStep {
  num: number;
  id: string;
  category: FlowCategory;
  title: string;
  routeBadge: string;
  description: string;
  nodes: NodeId[];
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
  monitoring: {
    label: 'Monitoring & Logs',
    color: '#DB2777',
    softBg: '#FDF2F8',
    border: '#FBCFE8',
    text: '#BE185D',
  },
  iac: {
    label: 'IaC (CloudFormation)',
    color: '#7C3AED',
    softBg: '#F5F3FF',
    border: '#DDD6FE',
    text: '#6D28D9',
  },
};

const NODES: DiagramNode[] = [
  // Left external column
  {
    id: 'users',
    label: 'Users',
    sublabel: 'Browser (HTTP)',
    x: 24,
    y: 222,
    w: 144,
    h: 56,
    accent: '#2563EB',
    Icon: UsersIcon,
  },
  {
    id: 'developer',
    label: 'Developer',
    sublabel: 'Workstation',
    x: 24,
    y: 318,
    w: 144,
    h: 54,
    accent: '#2563EB',
    Icon: DeveloperIcon,
  },
  {
    id: 'cloudformation',
    label: 'CloudFormation',
    sublabel: '01-network · 02-ecs',
    x: 18,
    y: 500,
    w: 162,
    h: 62,
    accent: '#7C3AED',
    Icon: AwsCloudFormationIcon,
  },

  // AWS Region top (outside VPC)
  {
    id: 'eventbridge',
    label: 'EventBridge',
    sublabel: 'rate: 1 minute',
    x: 372,
    y: 92,
    w: 158,
    h: 54,
    accent: '#E7157B',
    Icon: AwsEventBridgeIcon,
  },
  {
    id: 'lambda',
    label: 'Lambda',
    sublabel: 'Python 3.12 · X-API-Key',
    x: 568,
    y: 92,
    w: 184,
    h: 54,
    accent: '#ED7100',
    Icon: AwsLambdaIcon,
  },

  // Public Subnets
  {
    id: 'igw',
    label: 'IGW',
    sublabel: 'Internet Gateway',
    x: 266,
    y: 222,
    w: 152,
    h: 56,
    accent: '#8C4FFF',
    Icon: AwsIgwIcon,
  },
  {
    id: 'alb',
    label: 'ALB',
    sublabel: 'internet-facing · :80',
    x: 462,
    y: 222,
    w: 174,
    h: 56,
    accent: '#8C4FFF',
    Icon: AwsAlbIcon,
  },
  {
    id: 'nat',
    label: 'NAT Gateway',
    sublabel: 'single · private egress',
    x: 682,
    y: 222,
    w: 172,
    h: 56,
    accent: '#8C4FFF',
    Icon: AwsNatIcon,
  },

  // ECS Fargate Cluster inside Private App Subnets
  {
    id: 'frontend',
    label: 'frontend',
    sublabel: 'Nginx + React · 2 tasks',
    x: 280,
    y: 392,
    w: 182,
    h: 58,
    accent: '#0EA5E9',
    Icon: ReactIcon,
  },
  {
    id: 'api',
    label: 'api',
    sublabel: 'FastAPI :8000 · 2 tasks',
    x: 486,
    y: 392,
    w: 182,
    h: 58,
    accent: '#059669',
    Icon: FastApiIcon,
  },
  {
    id: 'worker',
    label: 'worker',
    sublabel: 'SQS · 1 task · Stop:120',
    x: 692,
    y: 392,
    w: 182,
    h: 58,
    accent: '#EA580C',
    Icon: DockerIcon,
  },
  {
    id: 'iam-role',
    label: 'IAM Task Role & Task Execution Role (DeploymentCircuitBreaker enabled)',
    sublabel: 'scoped Secrets Manager, ECR & CloudWatch access',
    x: 280,
    y: 466,
    w: 594,
    h: 34,
    accent: '#ED7100',
    Icon: AwsIamIcon,
  },

  // Private DB Subnets
  {
    id: 'rds',
    label: 'RDS PostgreSQL',
    sublabel: 'db.t3.micro · Engine 15',
    x: 472,
    y: 592,
    w: 212,
    h: 58,
    accent: '#3B48CC',
    Icon: AwsRdsIcon,
  },

  // Right external AWS services
  {
    id: 'ecr',
    label: 'ECR',
    sublabel: 'api, worker, frontend',
    x: 1032,
    y: 196,
    w: 184,
    h: 54,
    accent: '#ED7100',
    Icon: AwsEcrIcon,
  },
  {
    id: 'sqs',
    label: 'SQS',
    sublabel: 'pulsecheck-04-checks',
    x: 1032,
    y: 274,
    w: 184,
    h: 54,
    accent: '#E7157B',
    Icon: AwsSqsIcon,
  },
  {
    id: 'sqs-dlq',
    label: 'SQS DLQ',
    sublabel: 'after 5 failed receives',
    x: 1032,
    y: 346,
    w: 184,
    h: 50,
    accent: '#BE123C',
    Icon: AwsSqsDlqIcon,
  },
  {
    id: 'sns',
    label: 'SNS',
    sublabel: 'pulsecheck-04-alerts',
    x: 1032,
    y: 416,
    w: 184,
    h: 52,
    accent: '#E7157B',
    Icon: AwsSnsIcon,
  },
  {
    id: 'email',
    label: 'Email',
    sublabel: 'alert / recovered',
    x: 1032,
    y: 486,
    w: 184,
    h: 48,
    accent: '#E11D48',
    Icon: EmailIcon,
  },
  {
    id: 'secrets',
    label: 'Secrets Manager',
    sublabel: 'pulsecheck-04/prod',
    x: 1032,
    y: 552,
    w: 184,
    h: 54,
    accent: '#DD344C',
    Icon: AwsSecretsManagerIcon,
  },
  {
    id: 'cloudwatch',
    label: 'CloudWatch Logs',
    sublabel: '/ecs/* · /aws/lambda/*',
    x: 1032,
    y: 622,
    w: 184,
    h: 54,
    accent: '#E7157B',
    Icon: AwsCloudWatchIcon,
  },
];

const EDGES: DiagramEdge[] = [
  // CloudFormation IaC
  {
    id: 'cfn-vpc',
    from: 'cloudformation',
    to: 'igw',
    d: 'M 180 518 L 210 518 L 210 176 L 236 176',
    category: 'iac',
    label: '01-network',
    labelX: 188,
    labelY: 430,
  },
  {
    id: 'cfn-ecs',
    from: 'cloudformation',
    to: 'frontend',
    d: 'M 180 532 L 246 532 L 246 420 L 280 420',
    category: 'iac',
    label: '02-ecs',
    labelX: 192,
    labelY: 526,
  },
  {
    id: 'cfn-rds',
    from: 'cloudformation',
    to: 'rds',
    d: 'M 180 548 L 236 548 L 236 621 L 472 621',
    category: 'iac',
    label: 'DeletionPolicy: Delete',
    labelX: 256,
    labelY: 615,
  },
  {
    id: 'cfn-lambda',
    from: 'cloudformation',
    to: 'lambda',
    d: 'M 752 118 L 966 118 L 966 223 L 1032 223',
    category: 'iac',
    label: 'ECR image',
    labelX: 830,
    labelY: 112,
  },

  // User traffic
  {
    id: 'users-igw',
    from: 'users',
    to: 'igw',
    d: 'M 168 250 L 266 250',
    category: 'user',
    label: 'HTTP',
    labelX: 196,
    labelY: 244,
  },
  {
    id: 'igw-alb',
    from: 'igw',
    to: 'alb',
    d: 'M 418 250 L 462 250',
    category: 'user',
  },
  {
    id: 'alb-frontend',
    from: 'alb',
    to: 'frontend',
    d: 'M 502 278 L 502 316 L 371 316 L 371 392',
    category: 'user',
    label: '/*',
    labelX: 416,
    labelY: 310,
  },
  {
    id: 'alb-api',
    from: 'alb',
    to: 'api',
    d: 'M 548 278 L 548 392',
    category: 'user',
    label: '/api/*',
    labelX: 554,
    labelY: 316,
  },
  {
    id: 'alb-health',
    from: 'alb',
    to: 'api',
    d: 'M 588 278 L 588 392',
    category: 'user',
    label: '/health',
    labelX: 594,
    labelY: 334,
  },

  // EventBridge & App flow
  {
    id: 'eb-lambda',
    from: 'eventbridge',
    to: 'lambda',
    d: 'M 530 119 L 568 119',
    category: 'app',
    label: '1m',
    labelX: 539,
    labelY: 112,
  },
  {
    id: 'lambda-alb',
    from: 'lambda',
    to: 'alb',
    d: 'M 632 146 L 632 162 L 548 162 L 548 222',
    category: 'app',
    label: 'POST dispatch',
    labelX: 558,
    labelY: 156,
  },
  {
    id: 'api-sqs',
    from: 'api',
    to: 'sqs',
    d: 'M 622 392 L 622 301 L 1032 301',
    category: 'app',
    label: 'sends job',
    labelX: 786,
    labelY: 295,
  },
  {
    id: 'sqs-worker',
    from: 'sqs',
    to: 'worker',
    d: 'M 1032 314 L 936 314 L 936 420 L 874 420',
    category: 'app',
    label: 'consume',
    labelX: 882,
    labelY: 414,
  },
  {
    id: 'api-rds',
    from: 'api',
    to: 'rds',
    d: 'M 554 450 L 554 592',
    category: 'app',
    label: '5432',
    labelX: 518,
    labelY: 548,
  },
  {
    id: 'worker-rds',
    from: 'worker',
    to: 'rds',
    d: 'M 736 450 L 736 530 L 610 530 L 610 592',
    category: 'app',
  },

  // Monitoring / Alerts / Secrets / Logs
  {
    id: 'sqs-dlq',
    from: 'sqs',
    to: 'sqs-dlq',
    d: 'M 1124 328 L 1124 346',
    category: 'monitoring',
  },
  {
    id: 'worker-sns',
    from: 'worker',
    to: 'sns',
    d: 'M 874 436 L 972 436 L 972 442 L 1032 442',
    category: 'monitoring',
    label: 'alert',
    labelX: 984,
    labelY: 430,
  },
  {
    id: 'sns-email',
    from: 'sns',
    to: 'email',
    d: 'M 1124 468 L 1124 486',
    category: 'monitoring',
  },
  {
    id: 'secrets-iam',
    from: 'secrets',
    to: 'iam-role',
    d: 'M 1032 579 L 950 579 L 950 484 L 874 484',
    category: 'monitoring',
    label: 'read secret',
    labelX: 954,
    labelY: 572,
    dashed: true,
  },
  {
    id: 'ecs-cw',
    from: 'api',
    to: 'cloudwatch',
    d: 'M 642 450 L 642 522 L 926 522 L 926 648 L 1032 648',
    category: 'monitoring',
    label: 'stream logs',
    labelX: 934,
    labelY: 641,
    dashed: true,
  },
  {
    id: 'worker-cw',
    from: 'worker',
    to: 'cloudwatch',
    d: 'M 832 450 L 832 522 L 926 522 L 926 648 L 1032 648',
    category: 'monitoring',
    dashed: true,
  },
];

const FLOW_STEPS: FlowStep[] = [
  {
    num: 1,
    id: 'vpc',
    category: 'iac',
    title: 'Multi-AZ VPC Foundation',
    routeBadge: 'eu-west-2 (London) · VPC 10.0.0.0/16 · 2 AZ',
    description:
      'PulseCheck 04 runs serverless on Amazon ECS Fargate inside a VPC spanning two Availability Zones in London, separating public ingress, private tasks, and isolated database subnets.',
    nodes: ['igw', 'alb', 'nat', 'rds'],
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
    id: 'cloudformation',
    category: 'iac',
    title: 'Two-Stack CloudFormation Setup',
    routeBadge: '01-network-data.yaml · 02-ecs-service.yaml',
    description:
      'Instead of Terraform, all infrastructure is provisioned through two CloudFormation stacks: network/data resources in stack 01, and ECS Fargate services, ALB, and Lambda in stack 02.',
    nodes: ['cloudformation', 'ecr', 'rds', 'frontend'],
    edges: ['cfn-vpc', 'cfn-ecs', 'cfn-rds', 'cfn-lambda'],
    chain: [
      { id: 'cloudformation', role: '2 YAML stacks' },
      { id: 'ecr', role: 'Immutable tags' },
      { id: 'rds', role: 'Engine 15' },
    ],
  },
  {
    num: 3,
    id: 'user-ingress',
    category: 'user',
    title: 'User Request Enters IGW & ALB',
    routeBadge: 'Browser → IGW → ALB (HTTP :80)',
    description:
      'Incoming user traffic arrives through the Internet Gateway to the internet-facing Application Load Balancer, which routes /api/* and /health to FastAPI and /* to the React frontend.',
    nodes: ['users', 'developer', 'igw', 'alb'],
    edges: ['users-igw', 'igw-alb'],
    chain: [
      { id: 'users', role: 'HTTP request' },
      { id: 'igw', role: 'Gateway' },
      { id: 'alb', role: 'Path routing' },
    ],
  },
  {
    num: 4,
    id: 'ecs-fargate',
    category: 'user',
    title: 'Serverless ECS Fargate Cluster',
    routeBadge: 'pulsecheck-04-cluster · 2 frontend · 2 api · 1 worker',
    description:
      'No EC2 nodes or Kubernetes control plane to manage: frontend (2 tasks), FastAPI (2 tasks), and worker (1 task, StopTimeout: 120) run on Fargate with DeploymentCircuitBreaker enabled.',
    nodes: ['alb', 'frontend', 'api', 'worker', 'iam-role'],
    edges: ['alb-frontend', 'alb-api', 'alb-health'],
    chain: [
      { id: 'alb', role: '/*, /api/*, /health' },
      { id: 'frontend', role: '2 tasks' },
      { id: 'api', role: '2 tasks' },
      { id: 'worker', role: '1 task' },
    ],
  },
  {
    num: 5,
    id: 'eventbridge-lambda',
    category: 'app',
    title: 'EventBridge & Lambda Dispatcher',
    routeBadge: 'rate(1 min) → Lambda (Python 3.12) → X-API-Key',
    description:
      'Every minute, Amazon EventBridge invokes the Python 3.12 dispatcher Lambda, which calls POST dispatch on the ALB with an X-API-Key header to trigger scheduled uptime checks.',
    nodes: ['eventbridge', 'lambda', 'alb'],
    edges: ['eb-lambda', 'lambda-alb'],
    chain: [
      { id: 'eventbridge', role: 'rate(1 min)' },
      { id: 'lambda', role: 'Python 3.12' },
      { id: 'alb', role: 'POST dispatch' },
    ],
  },
  {
    num: 6,
    id: 'sqs-worker',
    category: 'app',
    title: 'SQS Queue & Worker Processing',
    routeBadge: 'api → SQS pulsecheck-04-checks → worker',
    description:
      'The FastAPI service publishes check jobs to Amazon SQS. The worker Fargate task pulls messages and performs HTTP, SSL, DNS, and AWS service health checks asynchronously.',
    nodes: ['api', 'sqs', 'worker'],
    edges: ['api-sqs', 'sqs-worker'],
    chain: [
      { id: 'api', role: 'sends job' },
      { id: 'sqs', role: 'Queue' },
      { id: 'worker', role: 'HTTP/SSL/DNS' },
    ],
  },
  {
    num: 7,
    id: 'rds-postgres',
    category: 'app',
    title: 'Persist Results in RDS PostgreSQL',
    routeBadge: 'RDS db.t3.micro · Engine 15 · DeletionPolicy: Delete',
    description:
      'Check results and history are persisted to RDS PostgreSQL in private DB subnets. DeletionPolicy: Delete ensures clean stack removal without leaving orphaned snapshots.',
    nodes: ['api', 'worker', 'rds'],
    edges: ['api-rds', 'worker-rds'],
    chain: [
      { id: 'api', role: 'Queries' },
      { id: 'worker', role: 'Results' },
      { id: 'rds', role: 'PostgreSQL 15' },
    ],
  },
  {
    num: 8,
    id: 'sns-dlq',
    category: 'monitoring',
    title: 'SNS Email Alerts & SQS DLQ',
    routeBadge: 'worker → SNS → Email · SQS → DLQ (5 fails)',
    description:
      'When checks fail or recover, the worker publishes an alert to SNS for email delivery. Messages failing 5 receive attempts move safely into the SQS Dead Letter Queue.',
    nodes: ['worker', 'sns', 'email', 'sqs', 'sqs-dlq'],
    edges: ['worker-sns', 'sns-email', 'sqs-dlq'],
    chain: [
      { id: 'worker', role: 'Publish alert' },
      { id: 'sns', role: 'Topic' },
      { id: 'email', role: 'Alert email' },
      { id: 'sqs-dlq', role: '5 fails' },
    ],
  },
  {
    num: 9,
    id: 'secrets-iam',
    category: 'monitoring',
    title: 'Secrets Manager & IAM Task Roles',
    routeBadge: 'DATABASE_URL & INTERNAL_API_KEY via Task Role',
    description:
      'Runtime secrets live in AWS Secrets Manager (pulsecheck-04/prod). ECS tasks retrieve DATABASE_URL and INTERNAL_API_KEY through IAM Task & Task Execution Roles.',
    nodes: ['secrets', 'iam-role'],
    edges: ['secrets-iam'],
    chain: [
      { id: 'secrets', role: 'pulsecheck-04/prod' },
      { id: 'iam-role', role: 'Task & Exec Role' },
    ],
  },
  {
    num: 10,
    id: 'cloudwatch-logs',
    category: 'monitoring',
    title: 'Centralized CloudWatch Logs',
    routeBadge: '/ecs/pulsecheck-04/* · /aws/lambda/*',
    description:
      'All ECS Fargate container logs and Lambda execution logs stream directly to Amazon CloudWatch Logs for unified troubleshooting and monitoring.',
    nodes: ['api', 'worker', 'cloudwatch'],
    edges: ['ecs-cw', 'worker-cw'],
    chain: [
      { id: 'api', role: 'API logs' },
      { id: 'worker', role: 'Worker logs' },
      { id: 'cloudwatch', role: 'Log groups' },
    ],
  },
];

const NODE_MAP = Object.fromEntries(NODES.map((n) => [n.id, n])) as Record<NodeId, DiagramNode>;

const FILTER_OPTIONS: { id: FilterMode; label: string; dotColor?: string }[] = [
  { id: 'all', label: 'Full Flow (1–10)' },
  { id: 'user', label: 'User Request', dotColor: '#2563EB' },
  { id: 'app', label: 'Check & Queue', dotColor: '#EA580C' },
  { id: 'monitoring', label: 'Alerts, Secrets & Logs', dotColor: '#DB2777' },
  { id: 'iac', label: 'CloudFormation IaC', dotColor: '#7C3AED' },
];

export default function PulseCheckEcsFlowAnimator() {
  const [viewMode, setViewMode] = useState<ViewMode>('animated');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [stepCursor, setStepCursor] = useState(2); // Start on User Request (step 3)
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState<1 | 1.5 | 2>(1);

  const visibleSteps = useMemo(() => {
    if (filterMode === 'all') return FLOW_STEPS;
    return FLOW_STEPS.filter((s) => s.category === filterMode);
  }, [filterMode]);

  const safeCursor = Math.min(stepCursor, Math.max(0, visibleSteps.length - 1));
  const activeStep = visibleSteps[safeCursor] ?? FLOW_STEPS[0];
  const activeMeta = CATEGORY_META[activeStep.category];

  const handleSelectFilter = (next: FilterMode) => {
    setFilterMode(next);
    setStepCursor(0);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (!isPlaying || viewMode !== 'animated') return;
    const durationMs = Math.round(3400 / speed);
    const timer = window.setInterval(() => {
      setStepCursor((prev) => (prev + 1) % visibleSteps.length);
    }, durationMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, speed, visibleSteps.length, viewMode]);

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
          <p className="text-xs font-medium text-[#7C3AED] flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-[#7C3AED]" />
            PulseCheck 04 · ECS Fargate &amp; CloudFormation Flow
          </p>
          <h3 className="text-base sm:text-lg font-bold text-[#0F1419] tracking-tight">
            Animated ECS Fargate Low-Level Architecture Diagram
          </h3>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg self-start lg:self-auto">
          {(
            [
              { id: 'animated', label: 'Animated Flow' },
              { id: 'lld', label: 'Clean LLD' },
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
              src="assets/aistudio/PulseCheck_04_ECS_clean.png"
              alt="Clean bubble-free PulseCheck 04 ECS Fargate Low Level Architecture Diagram"
              className="w-full h-auto block"
            />
          </div>
        </div>
      )}

      {viewMode === 'annotated' && (
        <div className="p-4 sm:p-6 bg-[#F9FAFB]">
          <div className="rounded-xl border border-[#DFE3EA] bg-white overflow-hidden">
            <img
              src="assets/aistudio/Gemini_Generated_Image_e0ae1ad75369eaa1_cf7c6817.jpeg"
              alt="Annotated PulseCheck 04 ECS Fargate Architecture Flow"
              className="w-full h-auto block"
            />
          </div>
        </div>
      )}

      {viewMode === 'animated' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Controls & Flow Filters */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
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

            <div className="flex items-center gap-2 self-start xl:self-auto">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous flow step"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#DFE3EA] text-[#0F1419] hover:border-[#7C3AED] hover:text-[#7C3AED] transition-colors cursor-pointer"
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
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#DFE3EA] text-[#0F1419] hover:border-[#7C3AED] hover:text-[#7C3AED] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Restart animation"
                title="Restart"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#DFE3EA] text-[#434C59] hover:border-[#7C3AED] hover:text-[#7C3AED] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setSpeed((prev) => (prev === 1 ? 1.5 : prev === 1.5 ? 2 : 1))}
                title="Change playback speed"
                className="px-2.5 h-8 rounded-lg border border-[#DFE3EA] text-xs font-mono font-medium text-[#434C59] hover:border-[#7C3AED] hover:text-[#7C3AED] transition-colors cursor-pointer"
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
                    Step {String(activeStep.num).padStart(2, '0')} / 10
                  </span>
                  <span className="text-xs font-semibold" style={{ color: activeMeta.text }}>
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
              viewBox="0 0 1240 712"
              className="w-full min-w-[920px] h-auto block select-none"
              role="img"
              aria-label="Animated PulseCheck 04 ECS Fargate and CloudFormation architecture diagram"
            >
              <defs>
                {Object.entries(CATEGORY_META).map(([key, meta]) => (
                  <marker
                    key={key}
                    id={`ecs-arrow-${key}`}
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
                  id="ecs-arrow-muted"
                  markerWidth="6"
                  markerHeight="6"
                  refX="5"
                  refY="3"
                  orient="auto"
                >
                  <path d="M 0 0 L 6 3 L 0 6 z" fill="#C4CBD6" />
                </marker>
                <filter id="ecs-packet-glow" x="-80%" y="-80%" width="260%" height="260%">
                  <feGaussianBlur stdDeviation="2.8" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <rect x="0" y="0" width="1240" height="712" fill="#FBFBFD" />

              {/* AWS Cloud Region Container */}
              <rect
                x="200"
                y="42"
                width="802"
                height="650"
                rx="10"
                fill="#FFFFFF"
                stroke="#475569"
                strokeWidth="1.6"
              />
              <g transform="translate(214, 52)">
                <svg x="0" y="0" width="16" height="16" viewBox="0 0 16 16">
                  <AwsRegionFlagIcon className="w-4 h-4" />
                </svg>
                <text
                  x="22"
                  y="13"
                  fontSize="12"
                  fontWeight="700"
                  fill="#0F172A"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  AWS Cloud · eu-west-2 (London)
                </text>
              </g>

              {/* VPC Container */}
              <rect
                x="224"
                y="164"
                width="716"
                height="510"
                rx="10"
                fill="#FAFAFF"
                stroke="#8C4FFF"
                strokeWidth="2"
              />
              <g transform="translate(238, 171)">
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
                  VPC 10.0.0.0/16 · 2 AZ
                </text>
              </g>

              {/* Public Subnets */}
              <rect
                x="244"
                y="196"
                width="676"
                height="98"
                rx="8"
                fill="#F2F8E9"
                stroke="#7AA116"
                strokeWidth="1.4"
              />
              <text
                x="258"
                y="212"
                fontSize="10.5"
                fontWeight="600"
                fill="#4D7C0F"
                fontFamily="IBM Plex Mono, monospace"
              >
                Public subnets: 10.0.1.0/24, 10.0.2.0/24
              </text>

              {/* Private App Subnets */}
              <rect
                x="244"
                y="324"
                width="676"
                height="208"
                rx="8"
                fill="#ECF8F8"
                stroke="#00A4A6"
                strokeWidth="1.4"
              />
              <text
                x="258"
                y="340"
                fontSize="10.5"
                fontWeight="600"
                fill="#0F766E"
                fontFamily="IBM Plex Mono, monospace"
              >
                Private app subnets: 10.0.11.0/24, 10.0.12.0/24
              </text>

              {/* ECS Cluster Box */}
              <rect
                x="262"
                y="352"
                width="638"
                height="164"
                rx="8"
                fill="#FFF7ED"
                stroke="#ED7100"
                strokeWidth="1.8"
              />
              <g transform="translate(274, 360)">
                <svg x="0" y="0" width="18" height="18" viewBox="0 0 18 18">
                  <AwsEcsIcon className="w-[18px] h-[18px]" />
                </svg>
                <text
                  x="24"
                  y="13"
                  fontSize="11.2"
                  fontWeight="700"
                  fill="#C2410C"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  ECS Cluster: pulsecheck-04-cluster (Fargate)
                </text>
              </g>

              {/* Private DB Subnets */}
              <rect
                x="244"
                y="556"
                width="676"
                height="104"
                rx="8"
                fill="#F3F0FF"
                stroke="#8C4FFF"
                strokeWidth="1.4"
              />
              <text
                x="258"
                y="574"
                fontSize="10.5"
                fontWeight="600"
                fill="#6D28D9"
                fontFamily="IBM Plex Mono, monospace"
              >
                Private DB subnets: 10.0.21.0/24, 10.0.22.0/24
              </text>

              {/* Subtle reference underlay badge for clean diagram */}
              <g transform="translate(24, 42)">
                <text
                  x="0"
                  y="10"
                  fontSize="10"
                  fontWeight="700"
                  fill="#0F1419"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  FLOW LEGEND
                </text>
                {(['user', 'app', 'monitoring', 'iac'] as FlowCategory[]).map((cat, i) => (
                  <g key={cat} transform={`translate(0, ${26 + i * 19})`}>
                    <line
                      x1="0"
                      y1="0"
                      x2="24"
                      y2="0"
                      stroke={CATEGORY_META[cat].color}
                      strokeWidth="2.8"
                      strokeDasharray={cat === 'monitoring' ? '4 3' : undefined}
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
                  y="116"
                  fontSize="9"
                  fill="#646E7D"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  Click any service to jump
                </text>
              </g>

              {/* Inactive Edges */}
              {EDGES.filter((e) => !activeEdgeSet.has(e.id)).map((edge) => (
                <path
                  key={`bg-${edge.id}`}
                  d={edge.d}
                  fill="none"
                  stroke="#CBD5E1"
                  strokeWidth="1.4"
                  strokeDasharray={edge.dashed ? '4 4' : undefined}
                  markerEnd="url(#ecs-arrow-muted)"
                  opacity={filterMode === 'all' || edge.category === filterMode ? 0.52 : 0.16}
                />
              ))}

              {/* Active Animated Edges */}
              {EDGES.filter((e) => activeEdgeSet.has(e.id)).map((edge, idx) => {
                const meta = CATEGORY_META[edge.category];
                return (
                  <g key={`active-${activeStep.id}-${edge.id}`}>
                    <path
                      d={edge.d}
                      fill="none"
                      stroke={meta.color}
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      opacity="0.16"
                    />
                    <path
                      d={edge.d}
                      fill="none"
                      stroke={meta.color}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={isPlaying ? 'flow-edge-active' : undefined}
                      strokeDasharray={edge.dashed ? '6 5' : undefined}
                      markerEnd={`url(#ecs-arrow-${edge.category})`}
                    />
                    {isPlaying && (
                      <circle r="4.5" fill={meta.color} filter="url(#ecs-packet-glow)">
                        <animateMotion
                          dur={packetDur}
                          begin={`${(idx * 0.28).toFixed(2)}s`}
                          repeatCount="indefinite"
                          path={edge.d}
                        />
                      </circle>
                    )}
                    {edge.label && edge.labelX !== undefined && edge.labelY !== undefined && (
                      <g>
                        <rect
                          x={edge.labelX - 3}
                          y={edge.labelY - 10}
                          width={edge.label.length * 6.1 + 8}
                          height={14}
                          rx="3"
                          fill="#FFFFFF"
                          stroke={meta.border}
                          strokeWidth="0.9"
                        />
                        <text
                          x={edge.labelX + 1}
                          y={edge.labelY}
                          fontSize="9.3"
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
                const isWideBar = node.id === 'iam-role';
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
                    {isWideBar ? (
                      <>
                        <svg x="10" y="8" width="18" height="18" viewBox="0 0 18 18">
                          <Icon className="w-[18px] h-[18px]" />
                        </svg>
                        <text
                          x="36"
                          y="21"
                          fontSize="10.4"
                          fontWeight="700"
                          fill="#0F1419"
                          fontFamily="Plus Jakarta Sans, sans-serif"
                        >
                          {node.label}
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
                          y={Math.round(node.h / 2) + 12}
                          fontSize="8.8"
                          fill="#646E7D"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {node.sublabel}
                        </text>
                      </>
                    )}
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
