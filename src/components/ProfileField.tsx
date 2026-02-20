/**
 * ProfileField Component
 * 
 * Reusable field display component for profile pages.
 * Shows label and value with optional masking and icons.
 * 
 * Usage:
 * <ProfileField label="Name" value="John Doe" />
 * <ProfileField label="Email" value="john@example.com" icon={<EmailIcon />} />
 * <ProfileField 
 *   label="Mobile" 
 *   value="9876543210"
 *   masked
 *   maskedLabel="Mobile (Last 4 digits)"
 * />
 */

import React from 'react';
import styled from 'styled-components';
import { tokens } from '@/styles/tokens';
import { HStack } from './Spacer';

interface ProfileFieldProps {
  label: string;
  value: string | number | React.ReactNode;
  masked?: boolean;
  maskedLabel?: string;
  icon?: React.ReactNode;
  error?: string;
  loading?: boolean;
  copyable?: boolean;
  onCopy?: () => void;
}

/**
 * Styled container for field
 */
const FieldContainer = styled.div.attrs({ className: 'field' })`
  display: flex;
  flex-direction: column;
  gap: ${tokens.spacing.sm};
  width: 100%;
  padding: ${tokens.spacing.md} 0;
  border-bottom: 1px solid ${tokens.colors.borderSecondary};

  span {
    word-break: break-word;
    overflow-wrap: anywhere;
  }

  &:last-child {
    border-bottom: none;
  }
`;

/**
 * Field label
 */
const FieldLabel = styled.label`
  display: flex;
  align-items: center;
  gap: ${tokens.spacing.sm};
  font-size: ${tokens.typography.fontSize.label};
  font-weight: ${tokens.typography.fontWeight.medium};
  color: ${tokens.colors.textSecondary};
`;

/**
 * Field value
 */
const FieldValue = styled.div`
  display: flex;
  align-items: center;
  gap: ${tokens.spacing.md};
  font-size: ${tokens.typography.fontSize.body};
  font-weight: ${tokens.typography.fontWeight.normal};
  color: ${tokens.colors.textPrimary};
  word-break: break-word;
  padding: ${tokens.spacing.sm} 0;

  span {
    word-break: break-word;
    overflow-wrap: anywhere;
  }

  /* Responsive: Stack on mobile if needed */
  @media (max-width: 639px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

/**
 * Icon container
 */
const IconContainer = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 1.5em;
  height: 1.5em;
  color: ${tokens.colors.primary};

  svg {
    width: 100%;
    height: 100%;
  }
`;

/**
 * Error message
 */
const ErrorMessage = styled.span`
  font-size: ${tokens.typography.fontSize.caption};
  color: ${tokens.colors.error};
  font-weight: ${tokens.typography.fontWeight.medium};
`;

/**
 * Loading skeleton
 */
const LoadingSkeleton = styled.div`
  height: 1.25rem;
  width: 60%;
  background: linear-gradient(
    90deg,
    ${tokens.colors.bgTertiary} 25%,
    ${tokens.colors.bgSecondary} 50%,
    ${tokens.colors.bgTertiary} 75%
  );
  background-size: 200% 100%;
  border-radius: ${tokens.radius.sm};
  animation: shimmer 1.5s infinite;

  @keyframes shimmer {
    0% {
      background-position: 200% 0;
    }
    100% {
      background-position: -200% 0;
    }
  }
`;

/**
 * Copy button
 */
const CopyButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: ${tokens.spacing.xs} ${tokens.spacing.sm};
  min-height: 44px;
  min-width: 44px;
  border: 1px solid ${tokens.colors.borderPrimary};
  border-radius: ${tokens.radius.md};
  background-color: ${tokens.colors.bgSecondary};
  color: ${tokens.colors.textSecondary};
  font-size: 0.75rem;
  cursor: pointer;
  transition: ${tokens.transitions.all};

  &:hover {
    background-color: ${tokens.colors.primary};
    color: ${tokens.colors.textInverse};
    border-color: ${tokens.colors.primary};
  }

  &:focus-visible {
    outline: 2px solid ${tokens.colors.primary};
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

/**
 * ProfileField component
 */
export const ProfileField = React.forwardRef<HTMLDivElement, ProfileFieldProps>(
  (
    {
      label,
      value,
      masked = false,
      maskedLabel,
      icon,
      error,
      loading = false,
      copyable = false,
      onCopy,
    },
    ref
  ) => {
    const [copied, setCopied] = React.useState(false);

    const handleCopy = () => {
      if (typeof value === 'string' || typeof value === 'number') {
        navigator.clipboard.writeText(String(value));
        setCopied(true);
        onCopy?.();
        setTimeout(() => setCopied(false), 2000);
      }
    };

    return (
      <FieldContainer
        ref={ref}
        role="region"
        aria-label={masked && maskedLabel ? maskedLabel : label}
      >
        <FieldLabel>
          {icon && <IconContainer>{icon}</IconContainer>}
          <span>{label}</span>
        </FieldLabel>

        {loading ? (
          <LoadingSkeleton />
        ) : error ? (
          <ErrorMessage role="alert">{error}</ErrorMessage>
        ) : (
          <HStack align="center" gap="md" fullWidth>
            <FieldValue>
              {typeof value === 'string' || typeof value === 'number' ? (
                <span title={String(value)}>{value}</span>
              ) : (
                value
              )}
            </FieldValue>
            {copyable && (
              <CopyButton
                type="button"
                onClick={handleCopy}
                title={copied ? 'Copied!' : 'Copy to clipboard'}
                aria-label={`Copy ${label}`}
              >
                {copied ? '✓' : '📋'}
              </CopyButton>
            )}
          </HStack>
        )}
      </FieldContainer>
    );
  }
);

ProfileField.displayName = 'ProfileField';

export default ProfileField;
