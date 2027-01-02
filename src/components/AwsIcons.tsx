import React from 'react';

export interface IconProps {
  className?: string;
}

/**
 * Crisp AWS & Cloud-Native architecture icons styled after official
 * AWS Architecture Icon categories:
 * - Networking & Content Delivery: #8C4FFF
 * - Compute & Containers: #ED7100
 * - Application Integration & Monitoring: #E7157B
 * - Security, Identity & Compliance: #DD344C
 * - Database: #3B48CC
 * - Kubernetes / CNCF: #326CE5
 */

export function UsersIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="10.5" r="4" stroke="#4F46E5" strokeWidth="2" />
      <path d="M8.5 23.5c0-3.5 3.4-6 7.5-6s7.5 2.5 7.5 6" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" />
      <circle cx="8" cy="12" r="2.6" stroke="#6366F1" strokeWidth="1.7" />
      <path d="M4 21.5c0-2.2 1.7-3.9 4-4.2" stroke="#6366F1" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="24" cy="12" r="2.6" stroke="#6366F1" strokeWidth="1.7" />
      <path d="M28 21.5c0-2.2-1.7-3.9-4-4.2" stroke="#6366F1" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function DeveloperIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="10" r="4.2" stroke="#16A34A" strokeWidth="2" />
      <path d="M8 24.5c0-4 3.6-6.8 8-6.8s8 2.8 8 6.8" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function GitHubIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16 4C9.37 4 4 9.37 4 16c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.4 11.4 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.22.7.83.58C24.56 25.8 28 21.3 28 16c0-6.63-5.37-12-12-12Z"
        fill="#0F1419"
      />
    </svg>
  );
}

export function TerraformIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M5 4l7.2 4.2v8.4L5 12.4V4Z" fill="#7B42BC" />
      <path d="M13.2 8.7l7.2 4.2v8.4l-7.2-4.2V8.7Z" fill="#5C4EE5" />
      <path d="M13.2 18.6l7.2 4.2V31l-7.2-4.2v-8.2Z" fill="#7B42BC" />
      <path d="M21.4 12.9l7.2-4.2v8.4l-7.2 4.2v-8.4Z" fill="#4040B2" />
    </svg>
  );
}

export function AnsibleIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="13" fill="#B91C1C" />
      <path
        d="M16 7.5L22.5 23h-2.7l-1.5-3.8-5.4-4.2L10.3 23H8l8-15.5Z"
        fill="#FFFFFF"
      />
      <path d="M13.8 14l4.1 3.2L16 12.3 13.8 14Z" fill="#FFFFFF" opacity="0.9" />
    </svg>
  );
}

export function AwsVpcIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="4" fill="#8C4FFF" />
      <path
        d="M10.5 21.5h11a3.5 3.5 0 0 0 .4-7 5 5 0 0 0-9.6-1.4A4 4 0 0 0 10.5 21.5Z"
        stroke="#FFFFFF"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <rect x="13.5" y="16" width="5" height="4" rx="0.8" fill="#8C4FFF" stroke="#FFFFFF" strokeWidth="1.4" />
      <path d="M14.7 16v-1.2a1.3 1.3 0 0 1 2.6 0V16" stroke="#FFFFFF" strokeWidth="1.4" />
    </svg>
  );
}

export function AwsIgwIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="12" stroke="#8C4FFF" strokeWidth="2" />
      <path d="M11 21v-5.5a5 5 0 0 1 10 0V21" stroke="#8C4FFF" strokeWidth="2" strokeLinecap="round" />
      <path d="M13 21v-5a3 3 0 0 1 6 0v5" stroke="#8C4FFF" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="9" y1="21" x2="23" y2="21" stroke="#8C4FFF" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function AwsAlbIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="11" y="5" width="10" height="7" rx="1.5" stroke="#8C4FFF" strokeWidth="1.9" />
      <path d="M16 12v4M8 16h16M8 16v4M16 16v4M24 16v4" stroke="#8C4FFF" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="5" y="20" width="6" height="6" rx="1.2" stroke="#8C4FFF" strokeWidth="1.8" />
      <rect x="13" y="20" width="6" height="6" rx="1.2" stroke="#8C4FFF" strokeWidth="1.8" />
      <rect x="21" y="20" width="6" height="6" rx="1.2" stroke="#8C4FFF" strokeWidth="1.8" />
    </svg>
  );
}

export function AwsNatIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="5" width="24" height="22" rx="3" stroke="#8C4FFF" strokeWidth="1.9" />
      <path d="M9 11h11M17 8.5L20.5 11 17 13.5" stroke="#8C4FFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 16h14M20 13.5L23.5 16 20 18.5" stroke="#8C4FFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 21h11M17 18.5L20.5 21 17 23.5" stroke="#8C4FFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AwsEc2JenkinsIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="4" fill="#ED7100" />
      <rect x="9" y="9" width="14" height="14" rx="1.5" stroke="#FFFFFF" strokeWidth="1.8" />
      <path d="M12.5 5v4M19.5 5v4M12.5 23v4M19.5 23v4M5 12.5h4M5 19.5h4M23 12.5h4M23 19.5h4" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
      <text x="16" y="19.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700" fontFamily="sans-serif">
        J
      </text>
    </svg>
  );
}

export function AwsEcrIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="4" fill="#ED7100" />
      <path d="M16 7l8 4.5v9L16 25l-8-4.5v-9L16 7Z" stroke="#FFFFFF" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M8 11.5L16 16l8-4.5M16 16v9" stroke="#FFFFFF" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export function AwsLambdaIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="4" fill="#ED7100" />
      <path
        d="M10.5 24l4.8-10.2-2.2-5.3H10V6.5h4.7l6.6 15.5h1.9V24h-3.6l-3.2-7.5L13 24h-2.5Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function AwsEventBridgeIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="4" fill="#E7157B" />
      <circle cx="16" cy="16" r="4" stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx="16" cy="7.5" r="2" fill="#FFFFFF" />
      <circle cx="24" cy="12" r="2" fill="#FFFFFF" />
      <circle cx="24" cy="20" r="2" fill="#FFFFFF" />
      <circle cx="16" cy="24.5" r="2" fill="#FFFFFF" />
      <circle cx="8" cy="20" r="2" fill="#FFFFFF" />
      <circle cx="8" cy="12" r="2" fill="#FFFFFF" />
      <path d="M16 9.5v2.5M22.2 13l-2.6 1.2M22.2 19l-2.6-1.2M16 22.5V20M9.8 19l2.6-1.2M9.8 13l2.6 1.2" stroke="#FFFFFF" strokeWidth="1.4" />
    </svg>
  );
}

export function AwsSqsIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="4" fill="#E7157B" />
      <rect x="7" y="10" width="18" height="12" rx="1.8" stroke="#FFFFFF" strokeWidth="1.7" />
      <path d="M11 13v6M14.5 13v6M18 13v6" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M21 14l2 2-2 2" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AwsSqsDlqIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="4" fill="#BE123C" />
      <rect x="6" y="10" width="20" height="12" rx="1.8" stroke="#FFFFFF" strokeWidth="1.7" />
      <path d="M10 13.5l3 2.5-3 2.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15.5 13.5v5M18 13.5v5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M22.5 13.5l-2.5 2.5 2.5 2.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AwsSnsIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="4" fill="#E7157B" />
      <path d="M8 10h11l-4 6v6l-3-2v-4L8 10Z" stroke="#FFFFFF" strokeWidth="1.7" strokeLinejoin="round" />
      <circle cx="23.5" cy="11" r="1.8" fill="#FFFFFF" />
      <circle cx="23.5" cy="16" r="1.8" fill="#FFFFFF" />
      <circle cx="23.5" cy="21" r="1.8" fill="#FFFFFF" />
      <path d="M19.5 13l2.4-1.5M19 16h2.7M19.5 18.5l2.4 1.5" stroke="#FFFFFF" strokeWidth="1.3" />
    </svg>
  );
}

export function EmailIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="8" width="24" height="16" rx="2.5" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2" />
      <path d="M5 9.5l11 8 11-8" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AwsSecretsManagerIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="4" fill="#DD344C" />
      <circle cx="16" cy="16" r="8" stroke="#FFFFFF" strokeWidth="1.6" strokeDasharray="3 2" />
      <rect x="11.5" y="15" width="9" height="7" rx="1.2" fill="#FFFFFF" />
      <path d="M13.5 15v-2.2a2.5 2.5 0 0 1 5 0V15" stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx="16" cy="18.3" r="1.1" fill="#DD344C" />
    </svg>
  );
}

export function AwsIamIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="4" fill="#DD344C" />
      <path d="M8.5 21.5a7.5 7.5 0 0 1 15 0H8.5Z" stroke="#FFFFFF" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M6.5 21.5h19" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 14v-3.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="16" cy="9.5" r="1.3" fill="#FFFFFF" />
    </svg>
  );
}

export function AwsRdsIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="4" fill="#3B48CC" />
      <ellipse cx="16" cy="10.5" rx="7" ry="2.8" stroke="#FFFFFF" strokeWidth="1.7" />
      <path d="M9 10.5v11c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-11" stroke="#FFFFFF" strokeWidth="1.7" />
      <path d="M9 16c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8" stroke="#FFFFFF" strokeWidth="1.5" />
    </svg>
  );
}

export function AwsEksK8sIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 3l10.6 5.1 2.6 11.4-7.3 9.2H10.1l-7.3-9.2L5.4 8.1 16 3Z"
        fill="#326CE5"
      />
      <circle cx="16" cy="16.2" r="5" stroke="#FFFFFF" strokeWidth="1.8" />
      <path
        d="M16 7.5v3.7M16 21.2v3.7M8.5 12l3.3 1.9M20.2 18.6l3.3 1.9M23.5 12l-3.3 1.9M11.8 18.6l-3.3 1.9"
        stroke="#FFFFFF"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ReactIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="2.6" fill="#0EA5E9" />
      <ellipse cx="16" cy="16" rx="12" ry="4.8" stroke="#0EA5E9" strokeWidth="1.7" />
      <ellipse cx="16" cy="16" rx="12" ry="4.8" stroke="#0EA5E9" strokeWidth="1.7" transform="rotate(60 16 16)" />
      <ellipse cx="16" cy="16" rx="12" ry="4.8" stroke="#0EA5E9" strokeWidth="1.7" transform="rotate(120 16 16)" />
    </svg>
  );
}

export function FastApiIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="13" fill="#059669" />
      <path d="M17.8 7.5L10 17.5h5.8L14.2 24.5 22 14.5h-5.8l1.6-7Z" fill="#FFFFFF" />
    </svg>
  );
}

export function DockerIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="7" y="13" width="3.2" height="3" rx="0.4" fill="#0284C7" />
      <rect x="11" y="13" width="3.2" height="3" rx="0.4" fill="#0284C7" />
      <rect x="15" y="13" width="3.2" height="3" rx="0.4" fill="#0284C7" />
      <rect x="11" y="9.2" width="3.2" height="3" rx="0.4" fill="#0284C7" />
      <rect x="15" y="9.2" width="3.2" height="3" rx="0.4" fill="#0284C7" />
      <rect x="19" y="13" width="3.2" height="3" rx="0.4" fill="#0284C7" />
      <path
        d="M4.5 17h19.8c1.6 0 2.7-.8 3.2-2.2-.8-.5-2-.6-2.8-.2.4 0 .2.5 0 .9M4.5 17c-.2 4.3 2.5 8 8.3 8 6.4 0 10.6-3.3 11.7-8"
        stroke="#0284C7"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#E0F2FE"
      />
      <circle cx="9.2" cy="20.4" r="1" fill="#0369A1" />
    </svg>
  );
}

export function PostgresMigrateIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="4" fill="#336791" />
      <ellipse cx="16" cy="11" rx="6.8" ry="2.6" stroke="#FFFFFF" strokeWidth="1.6" />
      <path d="M9.2 11v9.5c0 1.4 3 2.6 6.8 2.6s6.8-1.2 6.8-2.6V11" stroke="#FFFFFF" strokeWidth="1.6" />
      <path d="M13 17l3 3 3-3M16 14v6" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArgoCdIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="14" r="8.5" fill="#F97316" opacity="0.16" stroke="#EA580C" strokeWidth="1.9" />
      <circle cx="13" cy="13" r="1.6" fill="#0F1419" />
      <circle cx="19" cy="13" r="1.6" fill="#0F1419" />
      <path d="M12.5 17.5c1.5 1.5 5.5 1.5 7 0" stroke="#EA580C" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M10 21.5c-1.5 1.5-1.5 3.5 0 4.5M14 22c-.5 2-.5 3.5 0 4.5M18 22c.5 2 .5 3.5 0 4.5M22 21.5c1.5 1.5 1.5 3.5 0 4.5" stroke="#EA580C" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function PrometheusIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="13" fill="#E6522C" />
      <path
        d="M16 7.5c1.5 2.4 3.5 4.2 3.5 7.2 0 1.4-.6 2.6-1.5 3.4-.2-1.1-.8-1.9-1.5-2.5.1 1.6-.6 2.8-1.5 3.6-1.4-.9-2.5-2.5-2.5-4.5 0-2.8 2-4.6 3.5-7.2Z"
        fill="#FFFFFF"
      />
      <rect x="10.5" y="21" width="11" height="2" rx="1" fill="#FFFFFF" />
      <path d="M13 24.5h6" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function GrafanaIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="12.5" fill="#F97316" opacity="0.14" stroke="#EA580C" strokeWidth="2" />
      <path
        d="M16 9a7 7 0 1 1-6.5 4.5"
        stroke="#EA580C"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M16 12.2a3.8 3.8 0 1 1-3.3 2"
        stroke="#F97316"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="16" cy="16" r="1.8" fill="#EA580C" />
    </svg>
  );
}

export function AwsRegionFlagIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M4 3v14M4 4h11l-2.5 3.5L15 11H4" stroke="#00A4A6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AwsCloudFormationIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="4" fill="#E7157B" />
      <rect x="8.5" y="7.5" width="12" height="15" rx="1.2" stroke="#FFFFFF" strokeWidth="1.6" />
      <path d="M11.5 11.5h6M11.5 15h6M11.5 18.5h3.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M22.5 11.5v12.5a1 1 0 0 1-1 1H12" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M20.5 20.5l-1.8 1.8 1.8 1.8" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
    </svg>
  );
}

export function AwsEcsIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="4" fill="#ED7100" />
      <path
        d="M16 6.5l8 4.6v9.8L16 25.5l-8-4.6v-9.8l8-4.6Z"
        stroke="#FFFFFF"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <rect x="12" y="12.2" width="3.3" height="3.3" rx="0.4" fill="#FFFFFF" />
      <rect x="16.7" y="12.2" width="3.3" height="3.3" rx="0.4" fill="#FFFFFF" />
      <rect x="12" y="16.7" width="3.3" height="3.3" rx="0.4" fill="#FFFFFF" />
      <rect x="16.7" y="16.7" width="3.3" height="3.3" rx="0.4" fill="#FFFFFF" opacity="0.65" />
    </svg>
  );
}

export function AwsCloudWatchIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="4" fill="#E7157B" />
      <path
        d="M9.5 18.5h11a3 3 0 0 0 .3-6 4.2 4.2 0 0 0-8-1.2 3.3 3.3 0 0 0-3.3 7.2Z"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="19.5" cy="19.5" r="3.6" fill="#E7157B" stroke="#FFFFFF" strokeWidth="1.6" />
      <path d="M22.2 22.2L25 25" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M9 22.5h5M9 25h3.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.9" />
    </svg>
  );
}
