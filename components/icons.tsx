
import React from 'react';

const IconWrapper: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {children}
  </svg>
);

export const LockIcon: React.FC<{ className?: string }> = ({ className }) => (
  <IconWrapper className={className}>
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </IconWrapper>
);

export const ComputerIcon: React.FC<{ className?: string }> = ({ className }) => (
  <IconWrapper className={className}>
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
    <line x1="8" y1="21" x2="16" y2="21"></line>
    <line x1="12" y1="17" x2="12" y2="21"></line>
  </IconWrapper>
);

export const LinkedInIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
        <rect x="2" y="9" width="4" height="12"></rect>
        <circle cx="4" cy="4" r="2"></circle>
    </IconWrapper>
);

export const GitHubIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
    </IconWrapper>
);

export const MailIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <rect x="2" y="4" width="20" height="16" rx="2"></rect>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
    </IconWrapper>
);

export const CodeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <polyline points="16 18 22 12 16 6"></polyline>
        <polyline points="8 6 2 12 8 18"></polyline>
    </IconWrapper>
);

export const DatabaseIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
    </IconWrapper>
);

export const ShieldIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    </IconWrapper>
);

export const WebIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="2" y1="12" x2="22" y2="12"></line>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
    </IconWrapper>
);

// Skill Icons
export const MernIcon: React.FC<{ className?: string }> = ({ className }) => <CodeIcon className={className} />;
export const NodeJsIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}><path d="M12.55 21.913c-2.82 0-4.903-1.403-4.903-4.238V6.323h2.533v11.352c0 1.461.923 2.378 2.37 2.378 1.448 0 2.37- .917 2.37-2.378V6.323H17.45v11.352c0 2.835-2.082 4.238-4.9 4.238Z M9.32 2.087H6.788v2.333h2.532V2.087Z M3.56 6.323h2.533v10.372H3.56V6.323Z M18.147 2.087h2.533v2.333h-2.533V2.087Z M18.147 6.323h2.533v10.372h-2.533V6.323Z"/></IconWrapper>
);
export const PythonIcon: React.FC<{ className?: string }> = ({ className }) => (
  <IconWrapper className={className}><path d="M13.86 8.13c.36-1.14.16-2.4-.55-3.28-.9-.9-2.22-1.14-3.44- .66a4 4 0 0 0-2.87 3.52c0 .9.28 1.76.8 2.45A3.4 3.4 0 0 1 10.1 14c-1.14.36-2.4.16-3.28-.55-.9-.9-1.14-2.22-.66-3.44a4 4 0 0 0 3.52-2.87c.9 0 1.76.28 2.45.8a3.4 3.4 0 0 1 2.22-2.22c.1-.02.2-.02.3-.02.5 0 1 .18 1.4.5.48.48.74 1.12.7 1.8-.06 1.1- .76 2.03-1.78 2.4- .5.18-1.03.2-1.55.08zm-3.72 7.74c-.36 1.14-.16 2.4.55 3.28.9.9 2.22 1.14 3.44.66a4 4 0 0 0 2.87-3.52c0-.9-.28-1.76-.8-2.45a3.4 3.4 0 0 1-2.22 2.22c1.14-.36 2.4-.16 3.28.55.9.9 1.14 2.22.66 3.44a4 4 0 0 0-3.52 2.87c-.9 0-1.76-.28-2.45-.8a3.4 3.4 0 0 1-2.22 2.22c-.1.02-.2.02-.3.02-.5 0-1-.18-1.4-.5-.48-.48-.74-1.12-.7-1.8.06-1.1.76-2.03 1.78-2.4.5-.18 1.03-.2 1.55-.08z"/></IconWrapper>
);
export const PenTestIcon: React.FC<{ className?: string }> = ({ className }) => <ShieldIcon className={className} />;
export const EthicalHackingIcon: React.FC<{ className?: string }> = ({ className }) => (
  <IconWrapper className={className}>
    <path d="M20 12L12 4L4 12L12 20L20 12Z" />
    <path d="M12 12L20 4" />
    <path d="M12 12L4 20" />
    <path d="M12 12L20 20" />
    <path d="M12 12L4 4" />
  </IconWrapper>
);
export const AwsIcon: React.FC<{ className?: string }> = ({ className }) => (
  <IconWrapper className={className}><path d="M12 2.59a10 10 0 0 0-8.42 4.41L12 17.5l8.42-10.5A10 10 0 0 0 12 2.59Z M12 21.41l-8.42-10.5a10 10 0 0 1 16.84 0Z"/></IconWrapper>
);
export const MySqlIcon: React.FC<{ className?: string }> = ({ className }) => <DatabaseIcon className={className} />;
export const SecureCodeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <IconWrapper className={className}>
    <polyline points="16 18 22 12 16 6"></polyline>
    <polyline points="8 6 2 12 8 18"></polyline>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
  </IconWrapper>
);
export const VulnerabilityIcon: React.FC<{ className?: string }> = ({ className }) => (
    <IconWrapper className={className}>
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="12" y1="8" x2="12" y2="12"></line>
      <line x1="12" y1="16" x2="12.01" y2="16"></line>
    </IconWrapper>
);

// Social icons
export const XIcon: React.FC<{ className?: string }> = ({ className }) => (
  <IconWrapper className={className}>
    <path d="M18 6L9 15" />
    <path d="M9 6l9 9" />
  </IconWrapper>
);

export const FacebookIcon: React.FC<{ className?: string }> = ({ className }) => (
  <IconWrapper className={className}>
    <path d="M18 2h-3a4 4 0 0 0-4 4v3H8v4h3v8h4v-8h3l1-4h-4V6a1 1 0 0 1 1-1h3z" />
  </IconWrapper>
);

export const InstagramIcon: React.FC<{ className?: string }> = ({ className }) => (
  <IconWrapper className={className}>
    <rect x="3" y="3" width="18" height="18" rx="5"></rect>
    <circle cx="12" cy="12" r="4"></circle>
    <path d="M17.5 6.5h.01" />
  </IconWrapper>
);

export const TelegramIcon: React.FC<{ className?: string }> = ({ className }) => (
  <IconWrapper className={className}>
    <path d="M22 2L11 13"></path>
    <path d="M22 2l-7 20-4-9-9-4 20-7z"></path>
  </IconWrapper>
);

