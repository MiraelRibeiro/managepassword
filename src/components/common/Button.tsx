import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  TouchableOpacityProps,
} from 'react-native';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger' | 'success';
type ButtonSize = 'small' | 'medium' | 'large';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const Button: React.FC<ButtonProps> = ({
  title,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  style,
  textStyle,
  onPress,
  ...rest
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          container: styles.primaryContainer,
          text: styles.primaryText,
          disabledContainer: styles.primaryDisabled,
        };
      case 'secondary':
        return {
          container: styles.secondaryContainer,
          text: styles.secondaryText,
          disabledContainer: styles.secondaryDisabled,
        };
      case 'outline':
        return {
          container: styles.outlineContainer,
          text: styles.outlineText,
          disabledContainer: styles.outlineDisabled,
        };
      case 'danger':
        return {
          container: styles.dangerContainer,
          text: styles.dangerText,
          disabledContainer: styles.dangerDisabled,
        };
      case 'success':
        return {
          container: styles.successContainer,
          text: styles.successText,
          disabledContainer: styles.successDisabled,
        };
      default:
        return {
          container: styles.primaryContainer,
          text: styles.primaryText,
          disabledContainer: styles.primaryDisabled,
        };
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          container: styles.smallContainer,
          text: styles.smallText,
          iconSize: 16,
        };
      case 'large':
        return {
          container: styles.largeContainer,
          text: styles.largeText,
          iconSize: 24,
        };
      default:
        return {
          container: styles.mediumContainer,
          text: styles.mediumText,
          iconSize: 20,
        };
    }
  };

  const variantStyles = getVariantStyles();
  const sizeStyles = getSizeStyles();

  const containerStyle = [
    styles.baseContainer,
    variantStyles.container,
    sizeStyles.container,
    disabled && variantStyles.disabledContainer,
    fullWidth && styles.fullWidth,
    style,
  ];

  const textStyleCombined = [
    styles.baseText,
    variantStyles.text,
    sizeStyles.text,
    disabled && styles.disabledText,
    textStyle,
  ];

  const handlePress = (event: any) => {
    if (!loading && !disabled && onPress) {
      onPress(event);
    }
  };

  return (
    <TouchableOpacity
      style={containerStyle}
      onPress={handlePress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'outline' ? '#007AFF' : '#FFFFFF'}
        />
      ) : (
        <>
          {leftIcon && <>{leftIcon}</>}
          <Text style={textStyleCombined}>{title}</Text>
          {rightIcon && <>{rightIcon}</>}
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  baseContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    paddingHorizontal: 20,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  baseText: {
    textAlign: 'center',
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  
  // Variants
  primaryContainer: {
    backgroundColor: '#007AFF',
  },
  primaryText: {
    color: '#FFFFFF',
  },
  primaryDisabled: {
    backgroundColor: '#99C8FF',
  },
  
  secondaryContainer: {
    backgroundColor: '#6C757D',
  },
  secondaryText: {
    color: '#FFFFFF',
  },
  secondaryDisabled: {
    backgroundColor: '#A9B5C1',
  },
  
  outlineContainer: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  outlineText: {
    color: '#007AFF',
  },
  outlineDisabled: {
    borderColor: '#99C8FF',
  },
  
  dangerContainer: {
    backgroundColor: '#DC3545',
  },
  dangerText: {
    color: '#FFFFFF',
  },
  dangerDisabled: {
    backgroundColor: '#EFA2A9',
  },
  
  successContainer: {
    backgroundColor: '#28A745',
  },
  successText: {
    color: '#FFFFFF',
  },
  successDisabled: {
    backgroundColor: '#94D3A2',
  },
  
  // Sizes
  smallContainer: {
    paddingVertical: 8,
    minHeight: 36,
  },
  smallText: {
    fontSize: 12,
    marginHorizontal: 6,
  },
  
  mediumContainer: {
    paddingVertical: 12,
    minHeight: 48,
  },
  mediumText: {
    fontSize: 16,
    marginHorizontal: 8,
  },
  
  largeContainer: {
    paddingVertical: 16,
    minHeight: 56,
  },
  largeText: {
    fontSize: 18,
    marginHorizontal: 10,
  },
  
  // States
  disabledText: {
    opacity: 0.7,
  },
  
  // Modifiers
  fullWidth: {
    width: '100%',
  },
});

export default Button;