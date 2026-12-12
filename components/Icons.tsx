import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

function PhosphorIcon({
  size = 18,
  children,
  className = "",
  ...rest
}: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="18"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className ? `ph-icon ${className}` : "ph-icon"}
      {...rest}
    >
      {children}
    </svg>
  );
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <PhosphorIcon {...props}>
      <line x1="64" y1="192" x2="192" y2="64" />
      <polyline points="88 64 192 64 192 168" />
    </PhosphorIcon>
  );
}

export function ArrowDownIcon(props: IconProps) {
  return (
    <PhosphorIcon {...props}>
      <line x1="128" y1="40" x2="128" y2="216" />
      <polyline points="56 144 128 216 200 144" />
    </PhosphorIcon>
  );
}

export function ArrowDownRightIcon(props: IconProps) {
  return (
    <PhosphorIcon {...props}>
      <line x1="64" y1="64" x2="192" y2="192" />
      <polyline points="88 192 192 192 192 88" />
    </PhosphorIcon>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <PhosphorIcon {...props}>
      <line x1="40" y1="128" x2="216" y2="128" />
      <polyline points="144 56 216 128 144 200" />
    </PhosphorIcon>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <PhosphorIcon {...props}>
      <line x1="216" y1="128" x2="40" y2="128" />
      <polyline points="112 56 40 128 112 200" />
    </PhosphorIcon>
  );
}

export function CaretDownIcon(props: IconProps) {
  return (
    <PhosphorIcon {...props}>
      <polyline points="208 96 128 176 48 96" />
    </PhosphorIcon>
  );
}

export function DownloadSimpleIcon(props: IconProps) {
  return (
    <PhosphorIcon {...props}>
      <path d="M216,152v56a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V152" />
      <polyline points="88 112 128 152 168 112" />
      <line x1="128" y1="40" x2="128" y2="152" />
    </PhosphorIcon>
  );
}

export function EnvelopeSimpleIcon(props: IconProps) {
  return (
    <PhosphorIcon {...props}>
      <rect x="32" y="56" width="192" height="144" rx="8" />
      <polyline points="224 56 128 144 32 56" />
    </PhosphorIcon>
  );
}

export function ChatCircleIcon(props: IconProps) {
  return (
    <PhosphorIcon {...props}>
      <path d="M45.15,177.89A96,96,0,1,1,78.11,210.85l-31.9,9.57a8,8,0,0,1-9.93-9.93Z" />
      <line x1="96" y1="112" x2="160" y2="112" />
      <line x1="96" y1="144" x2="140" y2="144" />
    </PhosphorIcon>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <PhosphorIcon {...props}>
      <polyline points="40 144 96 200 224 72" />
    </PhosphorIcon>
  );
}

export function WarningCircleIcon(props: IconProps) {
  return (
    <PhosphorIcon {...props}>
      <circle cx="128" cy="128" r="96" />
      <line x1="128" y1="80" x2="128" y2="136" />
      <circle cx="128" cy="172" r="6" fill="currentColor" stroke="none" />
    </PhosphorIcon>
  );
}

export function CopyIcon(props: IconProps) {
  return (
    <PhosphorIcon {...props}>
      <rect x="40" y="88" width="128" height="128" rx="4" />
      <polyline points="88 88 88 40 216 40 216 168 168 168" />
    </PhosphorIcon>
  );
}

export function GlobeIcon(props: IconProps) {
  return (
    <PhosphorIcon {...props}>
      <circle cx="128" cy="128" r="96" />
      <ellipse cx="128" cy="128" rx="40" ry="96" />
      <line x1="36" y1="100" x2="220" y2="100" />
      <line x1="36" y1="156" x2="220" y2="156" />
    </PhosphorIcon>
  );
}

export function GitBranchIcon(props: IconProps) {
  return (
    <PhosphorIcon {...props}>
      <circle cx="68" cy="68" r="20" />
      <circle cx="188" cy="68" r="20" />
      <circle cx="68" cy="188" r="20" />
      <line x1="68" y1="88" x2="68" y2="168" />
      <path d="M188,88v16a24,24,0,0,1-24,24H68" />
    </PhosphorIcon>
  );
}

export function SparkleIcon(props: IconProps) {
  return (
    <PhosphorIcon {...props}>
      <path d="M128,28l22,78,78,22-78,22-22,78-22-78L28,128l78-22Z" />
    </PhosphorIcon>
  );
}

export function ShieldCheckIcon(props: IconProps) {
  return (
    <PhosphorIcon {...props}>
      <path d="M208,56v56c0,52.7-44.8,89.4-76.1,102.7a8,8,0,0,1-7.8,0C92.8,201.4,48,164.7,48,112V56a8,8,0,0,1,8-8H200A8,8,0,0,1,208,56Z" />
      <polyline points="88 136 112 160 168 104" />
    </PhosphorIcon>
  );
}
