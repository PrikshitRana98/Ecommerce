import React, {Component, ErrorInfo, ReactNode} from 'react';
import {View, StyleSheet} from 'react-native';
import {AppText, AppButton} from './index';
import {COLORS, SPACING} from '../constants';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: unknown): State {
    // Convert unknown error to Error instance
    const errorInstance =
      error instanceof Error
        ? error
        : new Error(typeof error === 'string' ? error : 'An unknown error occurred');

    return {
      hasError: true,
      error: errorInstance,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    
    // Call optional onError callback for external error handling/reporting
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
    });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <View style={styles.container}>
          <View style={styles.content}>
            <AppText size="xl" weight="bold" color="error" marginBottom="md">
              Something went wrong
            </AppText>
            <AppText
              size="md"
              color="textSecondary"
              marginBottom="lg"
              align="center"
              numberOfLines={3}>
              {this.state.error?.message || 'An unexpected error occurred'}
            </AppText>
            <AppButton
              title="Try Again"
              onPress={this.handleReset}
              variant="primary"
            />
          </View>
        </View>
      );
    }

    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  content: {
    alignItems: 'center',
    maxWidth: 300,
  },
});

