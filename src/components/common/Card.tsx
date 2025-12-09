import React from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
  TouchableOpacity,
  TouchableOpacityProps,
} from 'react-native';

type CardVariant = 'default' | 'elevated' | 'outline' | 'filled';
type CardRadius = 'small' | 'medium' | 'large' | 'none';

interface CardProps extends TouchableOpacityProps {
  children: React.ReactNode;
  variant?: CardVariant;
  radius?: CardRadius;
  padding?: 'none' | 'small' | 'medium' | 'large';
  margin?: 'none' | 'small' | 'medium' | 'large';
  style?: ViewStyle;
  onPress?: () => void;
  disabled?: boolean;
}

const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  radius = 'medium',
  padding = 'medium',
  margin = 'small',
  style,
  onPress,
  disabled = false,
  ...rest
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'elevated':
        return styles.elevated;
      case 'outline':
        return styles.outline;
      case 'filled':
        return styles.filled;
      default:
        return styles.default;
    }
  };

  const getRadiusStyles = () => {
    switch (radius) {
      case 'small':
        return styles.radiusSmall;
      case 'medium':
        return styles.radiusMedium;
      case 'large':
        return styles.radiusLarge;
      case 'none':
        return styles.radiusNone;
      default:
        return styles.radiusMedium;
    }
  };

  const getPaddingStyles = () => {
    switch (padding) {
      case 'none':
        return styles.paddingNone;
      case 'small':
        return styles.paddingSmall;
      case 'medium':
        return styles.paddingMedium;
      case 'large':
        return styles.paddingLarge;
      default:
        return styles.paddingMedium;
    }
  };

  const getMarginStyles = () => {
    switch (margin) {
      case 'none':
        return styles.marginNone;
      case 'small':
        return styles.marginSmall;
      case 'medium':
        return styles.marginMedium;
      case 'large':
        return styles.marginLarge;
      default:
        return styles.marginSmall;
    }
  };

  const containerStyle = [
    styles.baseCard,
    getVariantStyles(),
    getRadiusStyles(),
    getPaddingStyles(),
    getMarginStyles(),
    disabled && styles.disabled,
    style,
  ];

  if (onPress) {
    return (
      <TouchableOpacity
        style={containerStyle}
        onPress={onPress}
        disabled={disabled}
        activeOpacity={0.7}
        {...rest}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View style={containerStyle} {...rest}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  baseCard: {
    backgroundColor: '#FFFFFF',
    width: '100%',
  },
  
  // Variants
  default: {
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  
  elevated: {
    borderWidth: 0,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  
  outline: {
    borderWidth: 1.5,
    borderColor: '#007AFF',
    backgroundColor: 'transparent',
  },
  
  filled: {
    backgroundColor: '#F8F9FA',
    borderWidth: 0,
  },
  
  // Radius
  radiusSmall: {
    borderRadius: 8,
  },
  
  radiusMedium: {
    borderRadius: 12,
  },
  
  radiusLarge: {
    borderRadius: 20,
  },
  
  radiusNone: {
    borderRadius: 0,
  },
  
  // Padding
  paddingNone: {
    padding: 0,
  },
  
  paddingSmall: {
    padding: 12,
  },
  
  paddingMedium: {
    padding: 16,
  },
  
  paddingLarge: {
    padding: 20,
  },
  
  // Margin
  marginNone: {
    margin: 0,
  },
  
  marginSmall: {
    marginVertical: 8,
    marginHorizontal: 0,
  },
  
  marginMedium: {
    marginVertical: 12,
    marginHorizontal: 0,
  },
  
  marginLarge: {
    marginVertical: 16,
    marginHorizontal: 0,
  },
  
  // States
  disabled: {
    opacity: 0.5,
  },
});

export default Card;