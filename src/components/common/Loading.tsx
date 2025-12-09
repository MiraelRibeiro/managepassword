import React from 'react';
import {
  View,
  ActivityIndicator,
  StyleSheet,
  Text,
  ViewStyle,
  TextStyle,
} from 'react-native';

type LoadingSize = 'small' | 'large';
type LoadingVariant = 'default' | 'overlay' | 'fullscreen';
type LoadingColor = 'primary' | 'white' | 'black';

interface LoadingProps {
  size?: LoadingSize;
  variant?: LoadingVariant;
  color?: LoadingColor;
  text?: string;
  showText?: boolean;
  containerStyle?: ViewStyle;
  textStyle?: TextStyle;
  backgroundColor?: string;
  opacity?: number;
}

const Loading: React.FC<LoadingProps> = ({
  size = 'large',
  variant = 'default',
  color = 'primary',
  text = 'Carregando...',
  showText = false,
  containerStyle,
  textStyle,
  backgroundColor,
  opacity = 0.8,
}) => {
  const getColor = () => {
    switch (color) {
      case 'primary':
        return '#007AFF';
      case 'white':
        return '#FFFFFF';
      case 'black':
        return '#000000';
      default:
        return '#007AFF';
    }
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'overlay':
        return styles.overlay;
      case 'fullscreen':
        return styles.fullscreen;
      default:
        return styles.default;
    }
  };

  const getTextStyle = () => {
    switch (color) {
      case 'white':
        return styles.whiteText;
      default:
        return styles.defaultText;
    }
  };

  const variantStyles = getVariantStyles();
  const activityIndicatorColor = getColor();
  const textColorStyle = getTextStyle();

  const backgroundStyle = backgroundColor
    ? { backgroundColor }
    : variant === 'overlay'
    ? { backgroundColor: `rgba(0, 0, 0, ${opacity})` }
    : {};

  if (variant === 'default') {
    return (
      <View style={[styles.defaultContainer, containerStyle]}>
        <ActivityIndicator size={size} color={activityIndicatorColor} />
        {showText && text && (
          <Text style={[textColorStyle, styles.text, textStyle]}>{text}</Text>
        )}
      </View>
    );
  }

  return (
    <View style={[variantStyles, backgroundStyle, containerStyle]}>
      <View style={styles.loadingContent}>
        <ActivityIndicator size={size} color={activityIndicatorColor} />
        {showText && text && (
          <Text style={[textColorStyle, styles.text, textStyle]}>{text}</Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  defaultContainer: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  
  fullscreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },

  default: { // definir um default para o container normal
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  
  loadingContent: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  
  text: {
    marginTop: 12,
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  
  defaultText: {
    color: '#333',
  },
  
  whiteText: {
    color: '#FFFFFF',
  },
});

export default Loading;