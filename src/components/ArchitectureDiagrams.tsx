import React from 'react';
import { PulseCheckStage, RitualRoastTier } from '../data/portfolioData';

interface NodeProps {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  subtitle?: string;
  tone?: 'default' | 'accent' | 'dark' | 'muted';
}

function DiagramNode({ x, y, w, h, title, subtitle, tone = 'default' }: NodeProps) {
  const styles = {
    default: {
      fill: '#FFFFFF',
      stroke: '#CBD2DC',
      title: '#0F1419',
      subtitle: '#646E7D',
    },
    accent: {
      fill: '#EFF4FF',
      stroke: '#1D4ED8',
      title: '#1E3A8A',
      subtitle: '#3B5EA8',
    },
    dark: {
      fill: '#0F1419',
      stroke: '#0F1419',
      title: '#FFFFFF',
      subtitle: '#A7B1C2',
    },
    muted: {
      fill: '#F1F3F6',
      stroke: '#CFD5DE',
      title: '#333C49',
      subtitle: '#646E7D',
    },
  }[tone];

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={8}
        fill={styles.fill}
        stroke={styles.stroke}
        strokeWidth={1.25}
      />
      <text
        x={x + w / 2}
        y={subtitle ? y + h / 2 - 4 : y + h / 2 + 4}
        textAnchor="middle"
        fill={styles.title}
        fontSize="12"
        fontWeight="600"
        fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
      >
        {title}
      </text>
      {subtitle && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 12}
          textAnchor="middle"
          fill={styles.subtitle}
          fontSize="10"
          fontFamily="'IBM Plex Mono', monospace"
        >
          {subtitle}
        </text>
      )}
    </g>
  );
}

function ZoneBox({
  x,
  y,
  w,
  h,
  label,
  accent = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  accent?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={10}
        fill={accent ? 'rgba(29, 78, 216, 0.03)' : 'rgba(15, 20, 25, 0.02)'}
        stroke={accent ? '#93B4F5' : '#C4CBD6'}
        strokeWidth={1}
        strokeDasharray="5 4"
      />
      <text
        x={x + 12}
        y={y + 18}
        fill={accent ? '#1D4ED8' : '#525C6B'}
        fontSize="10"
        fontWeight="500"
        fontFamily="'IBM Plex Mono', monospace"
      >
        {label}
      </text>
    </g>
  );
}

function ArrowDefs() {
  return (
    <defs>
      <marker
        id="arrow-slate"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1 L 8 5 L 0 9 z" fill="#646E7D" />
      </marker>
      <marker
        id="arrow-blue"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1 L 8 5 L 0 9 z" fill="#1D4ED8" />
      </marker>
    </defs>
  );
}

export function PulseCheckDiagram({ stage }: { stage: PulseCheckStage['id'] }) {
  if (stage === 'console') {
    return (
      <svg
        viewBox="0 0 760 320"
        className="w-full h-auto block"
        role="img"
        aria-label="PulseCheck Stage 1 AWS Console architecture diagram"
      >
        <ArrowDefs />
        <ZoneBox x={132} y={24} w={604} h={272} label="AWS Region · Manual Console Deployment" />

        {/* Connectors */}
        <line x1="108" y1="126" x2="156" y2="126" stroke="#1D4ED8" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />
        <line x1="286" y1="126" x2="322" y2="126" stroke="#1D4ED8" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />
        <line x1="452" y1="108" x2="496" y2="86" stroke="#646E7D" strokeWidth="1.35" markerEnd="url(#arrow-slate)" />
        <line x1="452" y1="144" x2="496" y2="168" stroke="#1D4ED8" strokeWidth="1.35" markerEnd="url(#arrow-blue)" />
        <line x1="626" y1="172" x2="646" y2="172" stroke="#646E7D" strokeWidth="1.35" />
        <line x1="561" y1="202" x2="561" y2="226" stroke="#646E7D" strokeWidth="1.35" markerEnd="url(#arrow-slate)" />
        <line x1="496" y1="254" x2="444" y2="254" stroke="#646E7D" strokeWidth="1.35" markerEnd="url(#arrow-slate)" />
        <line x1="312" y1="254" x2="286" y2="254" stroke="#646E7D" strokeWidth="1.35" markerEnd="url(#arrow-slate)" />

        {/* Nodes */}
        <DiagramNode x={20} y={100} w={88} h={52} title="Users" subtitle="HTTPS" tone="dark" />
        <DiagramNode x={160} y={100} w={126} h={52} title="React App" subtitle="Web UI" />
        <DiagramNode x={326} y={100} w={126} h={52} title="FastAPI" subtitle="REST API" tone="accent" />
        <DiagramNode x={500} y={56} w={196} h={52} title="PostgreSQL" subtitle="Uptime Checks" />
        <DiagramNode x={500} y={146} w={196} h={52} title="SQS Queue + Worker" subtitle="Async Checks" />
        <DiagramNode x={500} y={228} w={126} h={48} title="Lambda" subtitle="Alert Handler" />
        <DiagramNode x={316} y={228} w={126} h={48} title="Amazon SNS" subtitle="Notifications" />
        <DiagramNode x={160} y={228} w={126} h={48} title="CloudWatch" subtitle="Logs & Alarms" tone="muted" />

        <text x={389} y={310} textAnchor="middle" fill="#646E7D" fontSize="10" fontFamily="'IBM Plex Mono', monospace">
          Baseline manual provisioning · validated end-to-end monitoring & alerting flow
        </text>
      </svg>
    );
  }

  if (stage === 'iac') {
    return (
      <svg
        viewBox="0 0 760 320"
        className="w-full h-auto block"
        role="img"
        aria-label="PulseCheck Stage 2 Terraform and Ansible architecture diagram"
      >
        <ArrowDefs />
        <ZoneBox x={20} y={22} w={232} h={272} label="IaC & CI Automation" accent />
        <ZoneBox x={274} y={22} w={466} h={272} label="AWS VPC · Provisioned via Terraform" />

        {/* Left Automation flow */}
        <DiagramNode x={44} y={62} w={184} h={52} title="Terraform" subtitle="VPC · RDS · SQS · SNS · IAM" tone="accent" />
        <DiagramNode x={44} y={138} w={184} h={52} title="Ansible" subtitle="Configures CI Server" />
        <DiagramNode x={44} y={214} w={184} h={52} title="Jenkins + ECR" subtitle="Build & Image Registry" tone="dark" />

        {/* Automation arrows */}
        <line x1="136" y1="190" x2="136" y2="210" stroke="#1D4ED8" strokeWidth="1.4" markerEnd="url(#arrow-blue)" />
        <line x1="228" y1="88" x2="270" y2="88" stroke="#1D4ED8" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />
        <line x1="228" y1="240" x2="294" y2="176" stroke="#1D4ED8" strokeWidth="1.35" strokeDasharray="4 3" markerEnd="url(#arrow-blue)" />

        {/* AWS Resources */}
        <DiagramNode x={298} y={64} w={128} h={50} title="React + FastAPI" subtitle="App Services" />
        <DiagramNode x={460} y={64} w={122} h={50} title="Amazon RDS" subtitle="PostgreSQL" />
        <DiagramNode x={604} y={64} w={116} h={50} title="IAM Policies" subtitle="Least Privilege" tone="muted" />
        <DiagramNode x={298} y={148} w={128} h={50} title="Amazon SQS" subtitle="Task Queue" tone="accent" />
        <DiagramNode x={460} y={148} w={122} h={50} title="AWS Lambda" subtitle="Worker Trigger" />
        <DiagramNode x={604} y={148} w={116} h={50} title="Amazon SNS" subtitle="Alert Fan-Out" />
        <DiagramNode x={298} y={224} w={422} h={46} title="CloudWatch Logs & Metrics" subtitle="Infrastructure Telemetry & Build Verification" tone="muted" />

        {/* Internal connectors */}
        <line x1="426" y1="89" x2="456" y2="89" stroke="#646E7D" strokeWidth="1.35" markerEnd="url(#arrow-slate)" />
        <line x1="362" y1="114" x2="362" y2="144" stroke="#646E7D" strokeWidth="1.35" markerEnd="url(#arrow-slate)" />
        <line x1="426" y1="173" x2="456" y2="173" stroke="#1D4ED8" strokeWidth="1.35" markerEnd="url(#arrow-blue)" />
        <line x1="582" y1="173" x2="600" y2="173" stroke="#646E7D" strokeWidth="1.35" markerEnd="url(#arrow-slate)" />

        <text x={380} y={310} textAnchor="middle" fill="#646E7D" fontSize="10" fontFamily="'IBM Plex Mono', monospace">
          Repeatable Terraform state + Ansible-configured Jenkins CI · zero console drift
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 760 330"
      className="w-full h-auto block"
      role="img"
      aria-label="PulseCheck Stage 3 Amazon EKS and GitOps architecture diagram"
    >
      <ArrowDefs />
      <ZoneBox x={18} y={22} w={178} h={280} label="GitOps Delivery" />
      <ZoneBox x={214} y={22} w={348} h={280} label="Amazon EKS Cluster · Helm Releases" accent />
      <ZoneBox x={580} y={22} w={162} h={280} label="AWS Managed & Sec" />

      {/* GitOps Column */}
      <DiagramNode x={34} y={58} w={146} h={48} title="GitHub Repo" subtitle="App + Helm Charts" />
      <DiagramNode x={34} y={132} w={146} h={48} title="Jenkins CI" subtitle="Ansible Managed" tone="dark" />
      <DiagramNode x={34} y={206} w={146} h={48} title="Amazon ECR" subtitle="Versioned Images" />

      {/* Delivery Arrows */}
      <line x1="107" y1="106" x2="107" y2="128" stroke="#646E7D" strokeWidth="1.35" markerEnd="url(#arrow-slate)" />
      <line x1="107" y1="180" x2="107" y2="202" stroke="#1D4ED8" strokeWidth="1.4" markerEnd="url(#arrow-blue)" />
      <line x1="180" y1="230" x2="232" y2="164" stroke="#1D4ED8" strokeWidth="1.35" strokeDasharray="4 3" markerEnd="url(#arrow-blue)" />
      <line x1="180" y1="82" x2="232" y2="82" stroke="#1D4ED8" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />

      {/* EKS Cluster Nodes */}
      <DiagramNode x={236} y={58} w={148} h={48} title="ArgoCD" subtitle="Helm Auto-Sync" tone="accent" />
      <DiagramNode x={400} y={58} w={144} h={48} title="React Pod" subtitle="Frontend Service" />
      <DiagramNode x={236} y={134} w={148} h={52} title="FastAPI Pods" subtitle="IRSA Bound" tone="accent" />
      <DiagramNode x={400} y={134} w={144} h={52} title="SQS Worker Pod" subtitle="IRSA Bound" />
      <DiagramNode x={236} y={214} w={308} h={52} title="Prometheus & Grafana" subtitle="API Metrics · Dashboards · Alerting" tone="muted" />

      {/* Internal EKS arrows */}
      <line x1="310" y1="106" x2="310" y2="130" stroke="#1D4ED8" strokeWidth="1.35" markerEnd="url(#arrow-blue)" />
      <line x1="400" y1="82" x2="388" y2="82" stroke="#646E7D" strokeWidth="1" />
      <line x1="310" y1="186" x2="310" y2="210" stroke="#646E7D" strokeWidth="1.35" markerEnd="url(#arrow-slate)" />

      {/* AWS Managed Column */}
      <DiagramNode x={596} y={58} w={130} h={48} title="Secrets Manager" subtitle="Runtime Creds" />
      <DiagramNode x={596} y={120} w={130} h={48} title="IRSA / IAM" subtitle="No Static Keys" tone="accent" />
      <DiagramNode x={596} y={182} w={130} h={48} title="RDS PostgreSQL" subtitle="Primary Data" />
      <DiagramNode x={596} y={240} w={130} h={44} title="SQS · SNS · λ" subtitle="Async Alerts" />

      {/* EKS to AWS arrows */}
      <line x1="544" y1="150" x2="592" y2="82" stroke="#646E7D" strokeWidth="1.2" markerEnd="url(#arrow-slate)" />
      <line x1="544" y1="160" x2="592" y2="144" stroke="#1D4ED8" strokeWidth="1.35" markerEnd="url(#arrow-blue)" />
      <line x1="544" y1="170" x2="592" y2="206" stroke="#646E7D" strokeWidth="1.2" markerEnd="url(#arrow-slate)" />
      <line x1="544" y1="180" x2="592" y2="262" stroke="#646E7D" strokeWidth="1.2" markerEnd="url(#arrow-slate)" />

      <text x={380} y={320} textAnchor="middle" fill="#646E7D" fontSize="10" fontFamily="'IBM Plex Mono', monospace">
        Jenkins → ECR → ArgoCD Helm sync onto EKS · zero static credentials via IRSA
      </text>
    </svg>
  );
}

export function RitualRoastDiagram({ tier }: { tier: RitualRoastTier['id'] }) {
  if (tier === 'ec2') {
    return (
      <svg
        viewBox="0 0 760 320"
        className="w-full h-auto block"
        role="img"
        aria-label="Ritual Roast 3-Tier EC2 High Availability AWS architecture diagram"
      >
        <ArrowDefs />
        <ZoneBox x={132} y={20} w={608} h={274} label="Custom Multi-AZ VPC (Chained Security Groups)" />
        <ZoneBox x={150} y={52} w={162} h={222} label="Public Subnets" />
        <ZoneBox x={332} y={52} w={184} h={222} label="Private App Subnets" accent />
        <ZoneBox x={536} y={52} w={186} h={222} label="Isolated Data Subnets" />

        {/* External user */}
        <DiagramNode x={18} y={136} w={90} h={52} title="Users" subtitle="HTTPS" tone="dark" />
        <line x1="108" y1="162" x2="164" y2="124" stroke="#1D4ED8" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />

        {/* Public */}
        <DiagramNode x={166} y={96} w={130} h={52} title="App Load Balancer" subtitle="AZ-a / AZ-b" tone="accent" />
        <DiagramNode x={166} y={182} w={130} h={52} title="NAT Gateway" subtitle="Outbound Egress" tone="muted" />

        {/* Private */}
        <DiagramNode x={352} y={96} w={144} h={52} title="EC2 ASG (AZ-a)" subtitle="App Instance" />
        <DiagramNode x={352} y={182} w={144} h={52} title="EC2 ASG (AZ-b)" subtitle="App Instance" />

        {/* Isolated Data */}
        <DiagramNode x={556} y={96} w={146} h={52} title="RDS MySQL" subtitle="Primary (AZ-a)" tone="accent" />
        <DiagramNode x={556} y={182} w={146} h={52} title="RDS Standby" subtitle="Sync Failover" />

        {/* Connectors */}
        <line x1="296" y1="122" x2="348" y2="122" stroke="#1D4ED8" strokeWidth="1.4" markerEnd="url(#arrow-blue)" />
        <line x1="296" y1="128" x2="348" y2="204" stroke="#1D4ED8" strokeWidth="1.4" markerEnd="url(#arrow-blue)" />
        <line x1="496" y1="122" x2="552" y2="122" stroke="#646E7D" strokeWidth="1.35" markerEnd="url(#arrow-slate)" />
        <line x1="496" y1="208" x2="552" y2="128" stroke="#646E7D" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#arrow-slate)" />
        <line x1="629" y1="148" x2="629" y2="178" stroke="#1D4ED8" strokeWidth="1.35" markerEnd="url(#arrow-blue)" />
        <line x1="352" y1="208" x2="300" y2="208" stroke="#646E7D" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#arrow-slate)" />

        <text x={380} y={310} textAnchor="middle" fill="#646E7D" fontSize="10" fontFamily="'IBM Plex Mono', monospace">
          Secrets Manager handles automated RDS credential rotation · Multi-AZ fault tolerance
        </text>
      </svg>
    );
  }

  if (tier === 'fargate') {
    return (
      <svg
        viewBox="0 0 760 320"
        className="w-full h-auto block"
        role="img"
        aria-label="Ritual Roast Containerized ECS Fargate architecture diagram"
      >
        <ArrowDefs />
        <ZoneBox x={286} y={24} w={452} h={270} label="Amazon ECS Fargate · Serverless Containers" accent />

        {/* Users & ALB */}
        <DiagramNode x={18} y={134} w={88} h={52} title="Users" subtitle="HTTPS" tone="dark" />
        <DiagramNode x={136} y={128} w={128} h={64} title="ALB Ingress" subtitle="Path Routing" tone="accent" />
        <line x1="106" y1="160" x2="132" y2="160" stroke="#1D4ED8" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />

        {/* Fargate Services */}
        <DiagramNode x={312} y={76} w={184} h={60} title="Next.js Service" subtitle="ECS Fargate · /*" tone="default" />
        <DiagramNode x={312} y={180} w={184} h={60} title="Flask API Service" subtitle="ECS Fargate · /api/*" tone="accent" />

        {/* Path routing arrows */}
        <line x1="264" y1="146" x2="308" y2="108" stroke="#1D4ED8" strokeWidth="1.4" markerEnd="url(#arrow-blue)" />
        <line x1="264" y1="172" x2="308" y2="208" stroke="#1D4ED8" strokeWidth="1.4" markerEnd="url(#arrow-blue)" />

        {/* Registry & Data */}
        <DiagramNode x={542} y={76} w={172} h={60} title="Amazon ECR" subtitle="Docker Images" tone="muted" />
        <DiagramNode x={542} y={180} w={172} h={60} title="Managed Data" subtitle="Task Role Auth" />

        <line x1="542" y1="106" x2="500" y2="106" stroke="#646E7D" strokeWidth="1.35" strokeDasharray="4 3" markerEnd="url(#arrow-slate)" />
        <line x1="542" y1="122" x2="500" y2="196" stroke="#646E7D" strokeWidth="1.2" strokeDasharray="4 3" markerEnd="url(#arrow-slate)" />
        <line x1="496" y1="210" x2="538" y2="210" stroke="#646E7D" strokeWidth="1.35" markerEnd="url(#arrow-slate)" />

        {/* Route labels */}
        <text x={274} y={114} fill="#1D4ED8" fontSize="10" fontFamily="'IBM Plex Mono', monospace">/</text>
        <text x={268} y={206} fill="#1D4ED8" fontSize="10" fontFamily="'IBM Plex Mono', monospace">/api</text>

        <text x={380} y={310} textAnchor="middle" fill="#646E7D" fontSize="10" fontFamily="'IBM Plex Mono', monospace">
          Independent container scaling · zero EC2 host patching · ECR image lifecycle
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 760 320"
      className="w-full h-auto block"
      role="img"
      aria-label="Ritual Roast Event-Driven Serverless AWS architecture diagram"
    >
      <ArrowDefs />
      <ZoneBox x={134} y={24} w={606} h={270} label="Fully Serverless AWS Architecture · Zero Idle Compute" accent />

      <DiagramNode x={18} y={134} w={88} h={52} title="Users" subtitle="Global" tone="dark" />
      <DiagramNode x={156} y={76} w={152} h={56} title="CloudFront CDN" subtitle="Edge HTTPS Delivery" tone="accent" />
      <DiagramNode x={356} y={76} w={158} h={56} title="Amazon S3" subtitle="Static Web Origin" />

      <DiagramNode x={156} y={188} w={152} h={56} title="API Gateway" subtitle="Managed REST Entry" tone="accent" />
      <DiagramNode x={356} y={188} w={158} h={56} title="AWS Lambda" subtitle="Stateless Compute" tone="accent" />
      <DiagramNode x={560} y={188} w={158} h={56} title="Amazon DynamoDB" subtitle="On-Demand NoSQL" />

      <DiagramNode x={560} y={76} w={158} h={56} title="IAM Least Privilege" subtitle="Scoped Execution Roles" tone="muted" />

      {/* Connectors */}
      <line x1="106" y1="150" x2="152" y2="108" stroke="#1D4ED8" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />
      <line x1="106" y1="168" x2="152" y2="214" stroke="#1D4ED8" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />
      <line x1="308" y1="104" x2="352" y2="104" stroke="#646E7D" strokeWidth="1.35" markerEnd="url(#arrow-slate)" />
      <line x1="308" y1="216" x2="352" y2="216" stroke="#1D4ED8" strokeWidth="1.4" markerEnd="url(#arrow-blue)" />
      <line x1="514" y1="216" x2="556" y2="216" stroke="#1D4ED8" strokeWidth="1.4" markerEnd="url(#arrow-blue)" />
      <line x1="639" y1="132" x2="639" y2="184" stroke="#646E7D" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#arrow-slate)" />

      <text x={380} y={310} textAnchor="middle" fill="#646E7D" fontSize="10" fontFamily="'IBM Plex Mono', monospace">
        Pay-per-request scaling from zero · eliminates server management and idle spend
      </text>
    </svg>
  );
}
