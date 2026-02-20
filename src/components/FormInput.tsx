/**
 * FormInput Component
 * 
 * Styled input field with label, error handling, and accessibility support.
 * Includes focus states, disabled state, and error styling.
 * 
 * Usage:
 * <FormInput label="Name" value="" onChange={handleChange} />
 * <FormInput label="Email" type="email" error="Invalid email" />
 * <FormInput label="Password" type="password" disabled />
 */

import React from 'react';
import styled from 'styled-components';
import { tokens, focusStyle, srOnlyStyle } from '@/styles/tokens';

interface FormInputProps {
  error?: string | boolean;
  disabled?: boolean;
  fullWidth?: boolean;
}

/**
 * Wrapper component for form input with label and error message
 */
export const FormInputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${tokens.spacing.sm};
  width: 100%;
`;

/**
 * Label element
 */
export const FormLabel = styled.label`
  ${tokens.components.label.fontSize && `font-size: ${tokens.components.label.fontSize};`}
  ${tokens.components.label.fontWeight && `font-weight: ${tokens.components.label.fontWeight};`}
  ${tokens.components.label.color && `color: ${tokens.components.label.color};`}
  ${tokens.components.label.marginBottom && `margin-bottom: ${tokens.components.label.marginBottom};`}
  display: block;
  cursor: pointer;
  transition: ${tokens.transitions.color};

  &:hover {
    color: ${tokens.colors.primary};
  }
`;

/**
 * Styled input element
 */
export const StyledInput = styled.input<FormInputProps>`
  /* Base styles */
  display: block;
  width: 100%;
  height: ${tokens.components.input.height};
  padding: ${tokens.components.input.paddingY} ${tokens.components.input.paddingX};
  border: ${tokens.components.input.border};
  border-radius: ${tokens.components.input.borderRadius};
  background-color: ${tokens.components.input.background};
  color: ${tokens.components.input.textColor};
  font-family: ${tokens.typography.fontFamily.base};
  font-size: ${tokens.typography.fontSize.body};
  line-height: ${tokens.typography.lineHeight.normal};
  transition: ${tokens.components.input.transition};

  /* Placeholder */
  &::placeholder {
    color: ${tokens.components.input.placeholderColor};
  }

  /* Focus state */
  &:focus {
    outline: none;
    border: 2px solid ${tokens.colors.borderFocus};
    box-shadow: 0 0 0 3px rgba(0, 102, 204, 0.1);
  }

  &:focus-visible {
    ${focusStyle}
    border: 2px solid ${tokens.colors.borderFocus};
  }

  /* Hover state */
  &:hover:not(:disabled):not(:focus) {
    border-color: ${tokens.colors.primary};
  }

  /* Error state */
  ${(props) =>
    props.error &&
    `
    border-color: ${tokens.colors.error};

    &:focus {
      border-color: ${tokens.colors.error};
      box-shadow: 0 0 0 3px rgba(211, 47, 47, 0.1);
    }
  `}

  /* Disabled state */
  &:disabled {
    background-color: ${tokens.components.input.disabledBackground};
    color: ${tokens.components.input.disabledTextColor};
    cursor: not-allowed;
    opacity: 0.6;
  }

  /* Responsive: Touch targets minimum 44px height on mobile */
  @media (max-width: 767px) {
    min-height: ${tokens.a11y.touchTargetMin};
  }
`;

/**
 * Styled textarea element
 */
export const StyledTextarea = styled.textarea<FormInputProps>`
  /* Base styles */
  display: block;
  width: 100%;
  min-height: 120px;
  padding: ${tokens.components.input.paddingY} ${tokens.components.input.paddingX};
  border: ${tokens.components.input.border};
  border-radius: ${tokens.components.input.borderRadius};
  background-color: ${tokens.components.input.background};
  color: ${tokens.components.input.textColor};
  font-family: ${tokens.typography.fontFamily.base};
  font-size: ${tokens.typography.fontSize.body};
  line-height: ${tokens.typography.lineHeight.normal};
  transition: ${tokens.components.input.transition};
  resize: vertical;

  /* Placeholder */
  &::placeholder {
    color: ${tokens.components.input.placeholderColor};
  }

  /* Focus state */
  &:focus {
    outline: none;
    border: 2px solid ${tokens.colors.borderFocus};
    box-shadow: 0 0 0 3px rgba(0, 102, 204, 0.1);
  }

  &:focus-visible {
    ${focusStyle}
    border: 2px solid ${tokens.colors.borderFocus};
  }

  /* Hover state */
  &:hover:not(:disabled):not(:focus) {
    border-color: ${tokens.colors.primary};
  }

  /* Error state */
  ${(props) =>
    props.error &&
    `
    border-color: ${tokens.colors.error};

    &:focus {
      border-color: ${tokens.colors.error};
      box-shadow: 0 0 0 3px rgba(211, 47, 47, 0.1);
    }
  `}

  /* Disabled state */
  &:disabled {
    background-color: ${tokens.components.input.disabledBackground};
    color: ${tokens.components.input.disabledTextColor};
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

/**
 * Select element
 */
export const StyledSelect = styled.select<FormInputProps>`
  /* Base styles */
  display: block;
  width: 100%;
  height: ${tokens.components.input.height};
  padding: ${tokens.components.input.paddingY} ${tokens.components.input.paddingX};
  border: ${tokens.components.input.border};
  border-radius: ${tokens.components.input.borderRadius};
  background-color: ${tokens.components.input.background};
  color: ${tokens.components.input.textColor};
  font-family: ${tokens.typography.fontFamily.base};
  font-size: ${tokens.typography.fontSize.body};
  line-height: ${tokens.typography.lineHeight.normal};
  transition: ${tokens.components.input.transition};
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right ${tokens.spacing.md} center;
  background-size: 1.25rem;
  padding-right: calc(${tokens.spacing.xl} + 1.25rem);

  /* Focus state */
  &:focus {
    outline: none;
    border: 2px solid ${tokens.colors.borderFocus};
    box-shadow: 0 0 0 3px rgba(0, 102, 204, 0.1);
  }

  &:focus-visible {
    ${focusStyle}
    border: 2px solid ${tokens.colors.borderFocus};
  }

  /* Hover state */
  &:hover:not(:disabled):not(:focus) {
    border-color: ${tokens.colors.primary};
  }

  /* Error state */
  ${(props) =>
    props.error &&
    `
    border-color: ${tokens.colors.error};

    &:focus {
      border-color: ${tokens.colors.error};
      box-shadow: 0 0 0 3px rgba(211, 47, 47, 0.1);
    }
  `}

  /* Disabled state */
  &:disabled {
    background-color: ${tokens.components.input.disabledBackground};
    color: ${tokens.components.input.disabledTextColor};
    cursor: not-allowed;
    opacity: 0.6;
  }

  /* Responsive: Touch targets minimum 44px height on mobile */
  @media (max-width: 767px) {
    min-height: ${tokens.a11y.touchTargetMin};
  }
`;

/**
 * Error message element
 */
export const FormError = styled.span`
  font-size: ${tokens.typography.fontSize.caption};
  font-weight: ${tokens.typography.fontWeight.medium};
  color: ${tokens.colors.error};
  display: block;
  margin-top: ${tokens.spacing.xs};
`;

/**
 * Helper text element
 */
export const FormHelper = styled.span`
  font-size: ${tokens.typography.fontSize.caption};
  color: ${tokens.colors.textTertiary};
  display: block;
  margin-top: ${tokens.spacing.xs};
`;

/**
 * Screen reader only label for accessibility
 */
export const SRLabel = styled.label`
  ${srOnlyStyle}
`;

/**
 * Complete FormInput component with label, input, and error handling
 */
interface FormInputComponentProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
  srLabel?: string;
}

export const FormInput = React.forwardRef<
  HTMLInputElement,
  FormInputComponentProps
>(
  (
    {
      label,
      error,
      helperText,
      fullWidth = true,
      srLabel,
      ...inputProps
    },
    ref
  ) => {
    const inputId = inputProps.id || `input-${Math.random().toString(36).substr(2, 9)}`;

    return (
      <FormInputGroup>
        {label && <FormLabel htmlFor={inputId}>{label}</FormLabel>}
        {srLabel && <SRLabel htmlFor={inputId}>{srLabel}</SRLabel>}
        <StyledInput
          ref={ref}
          id={inputId}
          error={!!error}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...inputProps}
        />
        {error && (
          <FormError id={`${inputId}-error`} role="alert">
            {error}
          </FormError>
        )}
        {helperText && !error && (
          <FormHelper id={`${inputId}-helper`}>{helperText}</FormHelper>
        )}
      </FormInputGroup>
    );
  }
);

FormInput.displayName = 'FormInput';

export default FormInput;
