/**
 * ErrorBoundary Component
 * Catches React component errors and displays fallback UI using design system
 */

import React, { ReactNode } from 'react';
import styled from 'styled-components';
import { logger } from '@/env';
import { tokens } from '@/styles/tokens';
import Card from './Card';
import { H2, Body, Caption } from './Typography';
import Button from './Button';
import Container from './Container';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

const ErrorContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 400px;
  padding: ${tokens.spacing.xl};
  text-align: center;
`;

const ErrorCard = styled(Card)`
  background-color: ${tokens.colors.errorLighter};
  border-color: ${tokens.colors.error};
  max-width: 500px;
  width: 100%;

  h2 {
    color: ${tokens.colors.error};
    margin-top: 0;
  }

  p {
    color: ${tokens.colors.textSecondary};
  }
`;

const ErrorDetails = styled.pre`
  background-color: ${tokens.colors.bgSecondary};
  border: 1px solid ${tokens.colors.borderPrimary};
  border-radius: ${tokens.radius.md};
  padding: ${tokens.spacing.md};
  font-size: ${tokens.typography.fontSize.caption};
  color: ${tokens.colors.textPrimary};
  overflow-x: auto;
  text-align: left;
  margin-top: ${tokens.spacing.lg};
  max-width: 600px;
  max-height: 150px;
  font-family: ${tokens.typography.fontFamily.mono};
`;

const ActionContainer = styled.div`
  display: flex;
  gap: ${tokens.spacing.md};
  justify-content: center;
  margin-top: ${tokens.spacing.lg};

  @media (max-width: 639px) {
    flex-direction: column;

    button {
      width: 100%;
    }
  }
`;

/**
 * ErrorBoundary class component
 * Catches errors in child components and displays error UI
 */
export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    logger.error(`ErrorBoundary caught error: ${error.message}`);
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    logger.error(`Error boundary info: ${errorInfo.componentStack}`);
  }

  handleReset = (): void => {
    logger.info('ErrorBoundary reset by user');
    this.setState({ hasError: false, error: null });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <Container padded>
          <ErrorContainer role="alert" aria-live="assertive">
            <ErrorCard padding="lg">
              <H2 style={{ color: 'inherit', marginTop: 0 }}>
                Oops! Something went wrong
              </H2>
              <Body style={{ color: 'inherit' }}>
                We encountered an unexpected error while rendering the page.
              </Body>
              {process.env.NODE_ENV === 'development' && this.state.error && (
                <>
                  <Caption style={{ marginTop: `${tokens.spacing.lg}` }}>
                    Error details (development only):
                  </Caption>
                  <ErrorDetails>{this.state.error.toString()}</ErrorDetails>
                </>
              )}
              <ActionContainer>
                <Button variant="danger" onClick={this.handleReset}>
                  Try Again
                </Button>
              </ActionContainer>
            </ErrorCard>
          </ErrorContainer>
        </Container>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
