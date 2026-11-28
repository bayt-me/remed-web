export function IconBase({
  children,
  className = 'h-5 w-5',
  strokeWidth = 1.8,
  ...props
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function SunIcon(props) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M4.5 12h-2M21.5 12h-2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" />
    </IconBase>
  );
}

export function MoonIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M20.2 14.4A8.2 8.2 0 0 1 9.6 3.8 8.3 8.3 0 1 0 20.2 14.4Z" />
    </IconBase>
  );
}

export function MenuIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </IconBase>
  );
}

export function CloseIcon(props) {
  return (
    <IconBase strokeWidth={2.1} {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </IconBase>
  );
}

export function DownloadIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M12 3.5v11.5M7.5 10.5 12 15l4.5-4.5" />
      <path d="M4.5 16.5v2A2 2 0 0 0 6.5 20.5h11a2 2 0 0 0 2-2v-2" />
    </IconBase>
  );
}

export function ArrowRightIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M4.5 12h15M13.5 6l6 6-6 6" />
    </IconBase>
  );
}

export function ArrowDownIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M12 4.5v15M6 13.5l6 6 6-6" />
    </IconBase>
  );
}

export function ArrowUpRightIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M7 17 17 7M8 7h9v9" />
    </IconBase>
  );
}

export function CheckIcon(props) {
  return (
    <IconBase strokeWidth={2.3} {...props}>
      <path d="M5 12.5l4.8 4.7L19 7.5" />
    </IconBase>
  );
}

export function PlusIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M12 5v14M5 12h14" />
    </IconBase>
  );
}

export function BellIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M18 16H6l1.2-2V10A4.8 4.8 0 0 1 12 5a4.8 4.8 0 0 1 4.8 5v4L18 16Z" />
      <path d="M10 18.8c.5.8 1.2 1.2 2 1.2s1.5-.4 2-1.2" />
    </IconBase>
  );
}

export function ShieldIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M12 3.5 19 6.2v5.6c0 4.4-3.2 7.5-7 9-3.8-1.5-7-4.6-7-9V6.2L12 3.5Z" />
      <path d="m9.2 12 2 2 3.8-4.2" />
    </IconBase>
  );
}

export function ScanIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16M6.5 12h11" />
    </IconBase>
  );
}

export function MicIcon(props) {
  return (
    <IconBase {...props}>
      <rect x="9.2" y="3.5" width="5.6" height="10.2" rx="2.8" />
      <path d="M6.5 11.5a5.5 5.5 0 0 0 11 0M12 17v3.5M9 20.5h6" />
    </IconBase>
  );
}

export function AssistantIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M5 5.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9.5L5 20.5v-3a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z" />
      <path d="M9 11.5h6M12 8.5v6" />
    </IconBase>
  );
}

export function MedsIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M10.5 4.5a4.24 4.24 0 0 1 6 0l3 3a4.24 4.24 0 0 1 0 6l-6 6a4.24 4.24 0 0 1-6 0l-3-3a4.24 4.24 0 0 1 0-6l6-6Z" />
      <path d="m8.5 8.5 7 7" />
    </IconBase>
  );
}

export function LogsIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M9 4.5h6V7H9V4.5Z" />
      <path d="M9 5.5H6.5A1.5 1.5 0 0 0 5 7v12a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19V7a1.5 1.5 0 0 0-1.5-1.5H15" />
      <path d="M8.5 11.5h7M8.5 15.5h5" />
    </IconBase>
  );
}

export function ProfileIcon(props) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 19.5c0-3.7 3.1-5.5 7-5.5s7 1.8 7 5.5" />
    </IconBase>
  );
}

export function LockIcon(props) {
  return (
    <IconBase {...props}>
      <rect x="6" y="11" width="12" height="8.5" rx="1.5" />
      <path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
    </IconBase>
  );
}

export function WifiOffIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M3 3l18 18" />
      <path d="M8.5 15.5a5 5 0 0 1 5.4-.9M5 12.5a10 10 0 0 1 4-2.2M2.5 9.5A14.5 14.5 0 0 1 8 6.3M14.5 6.6a14.5 14.5 0 0 1 7 2.9M16 12.4c.7.2 1.4.5 2 .9" />
      <path d="M12 19.5h.01" />
    </IconBase>
  );
}

export function CpuIcon(props) {
  return (
    <IconBase {...props}>
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <path d="M9.5 2.5v3M14.5 2.5v3M9.5 18.5v3M14.5 18.5v3M2.5 9.5h3M2.5 14.5h3M18.5 9.5h3M18.5 14.5h3" />
    </IconBase>
  );
}

export function SparklesIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M12 3.5 13.4 8l4.5 1.4-4.5 1.4L12 15.3l-1.4-4.5L6.1 9.4 10.6 8 12 3.5Z" />
      <path d="M18.5 15.5l.7 2.1 2.1.7-2.1.7-.7 2.1-.7-2.1-2.1-.7 2.1-.7.7-2.1Z" />
      <path d="M5 16l.6 1.6L7.2 18l-1.6.6L5 20.2l-.6-1.6L2.8 18l1.6-.4L5 16Z" />
    </IconBase>
  );
}

export function CalendarIcon(props) {
  return (
    <IconBase {...props}>
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
      <path d="M7.5 3v4M16.5 3v4M3.5 9.5h17" />
      <path d="M8 13h.01M12 13h.01M16 13h.01M8 16.5h.01M12 16.5h.01" />
    </IconBase>
  );
}

export function ClockIcon(props) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </IconBase>
  );
}

export function HeartPulseIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M20.3 5.8a5 5 0 0 0-7.1 0L12 7l-1.2-1.2a5 5 0 1 0-7.1 7.1L12 21l8.3-8.1a5 5 0 0 0 0-7.1Z" />
      <path d="M4.5 12h3l1.5-3 2.5 6 2-4 1.5 1h4.5" />
    </IconBase>
  );
}

export function FileTextIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M6 3.5h8l4 4v13H6a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 6 3.5Z" />
      <path d="M14 3.5v4h4M8.5 12h7M8.5 15.5h7M8.5 8.5h3" />
    </IconBase>
  );
}

export function UsersIcon(props) {
  return (
    <IconBase {...props}>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19c0-3 2.5-4.5 5.5-4.5s5.5 1.5 5.5 4.5" />
      <path d="M15.5 5.2a3 3 0 0 1 0 5.6M17.5 14.7c2 .5 3 1.9 3 4.3" />
    </IconBase>
  );
}

export function ChevronDownIcon(props) {
  return (
    <IconBase strokeWidth={2} {...props}>
      <path d="m6.5 9.5 5.5 5.5 5.5-5.5" />
    </IconBase>
  );
}

export function AlertTriangleIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M12 4 20.5 19h-17L12 4Z" />
      <path d="M12 9.8v4M12 16.4h.01" />
    </IconBase>
  );
}

export function AccessibilityIcon(props) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="4.5" r="1.5" />
      <path d="M5.5 8.5c4.3 1 8.7 1 13 0M12 8.5v5M12 13.5 8.5 20M12 13.5l3.5 6.5" />
    </IconBase>
  );
}

export function PhoneIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M6.5 4.5h3l1.5 3.5-1.8 1.8a12.5 12.5 0 0 0 5 5l1.8-1.8 3.5 1.5v3a2 2 0 0 1-2 2C10.3 19.5 4.5 13.7 4.5 6.5a2 2 0 0 1 2-2Z" />
    </IconBase>
  );
}

export function GithubIcon({ className = 'h-5 w-5', ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.77-.24.77-.54v-2.1c-3.12.68-3.78-1.32-3.78-1.32-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.72.39-1.22.71-1.5-2.49-.28-5.11-1.24-5.11-5.54 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.61 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.68.11 2.96.72.78 1.16 1.78 1.16 3 0 4.31-2.63 5.26-5.13 5.54.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z" />
    </svg>
  );
}
