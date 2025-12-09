import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ViewStyle,
  TextStyle,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

type HeaderVariant = 'default' | 'transparent' | 'gradient';
type HeaderAlignment = 'left' | 'center' | 'right';

interface HeaderProps {
  title?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onLeftPress?: () => void;
  onRightPress?: () => void;
  showBackButton?: boolean;
  variant?: HeaderVariant;
  alignment?: HeaderAlignment;
  safeArea?: boolean;
  statusBarColor?: string;
  statusBarStyle?: 'light-content' | 'dark-content';
  containerStyle?: ViewStyle;
  contentStyle?: ViewStyle;
  titleStyle?: TextStyle;
  leftContainerStyle?: ViewStyle;
  rightContainerStyle?: ViewStyle;
  children?: React.ReactNode;
}

const Header: React.FC<HeaderProps> = ({
  title,
  leftIcon,
  rightIcon,
  onLeftPress,
  onRightPress,
  showBackButton = false,
  variant = 'default',
  alignment = 'center',
  safeArea = true,
  statusBarColor,
  statusBarStyle = 'dark-content',
  containerStyle,
  contentStyle,
  titleStyle,
  leftContainerStyle,
  rightContainerStyle,
  children,
}) => {
  const navigation = useNavigation();

  const handleLeftPress = () => {
    if (onLeftPress) {
      onLeftPress();
    } else if (showBackButton) {
      navigation.goBack();
    }
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'transparent':
        return styles.transparent;
      case 'gradient':
        return styles.gradient;
      default:
        return styles.default;
    }
  };

  const getAlignmentStyles = () => {
    switch (alignment) {
      case 'left':
        return styles.alignLeft;
      case 'right':
        return styles.alignRight;
      default:
        return styles.alignCenter;
    }
  };

  const variantStyles = getVariantStyles();
  const alignmentStyles = getAlignmentStyles();

  const statusBarBackgroundColor = statusBarColor || 
    (variant === 'default' ? '#FFFFFF' : 'transparent');

  const renderLeft = () => {
    if (!showBackButton && !leftIcon) return <View style={styles.emptySide} />;

    const iconToShow = leftIcon || (
      <Ionicons name="arrow-back" size={24} color="#333" />
    );

    return (
      <TouchableOpacity
        style={[styles.sideContainer, leftContainerStyle]}
        onPress={handleLeftPress}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        {iconToShow}
      </TouchableOpacity>
    );
  };

  const renderRight = () => {
    if (!rightIcon) return <View style={styles.emptySide} />;

    return (
      <TouchableOpacity
        style={[styles.sideContainer, rightContainerStyle]}
        onPress={onRightPress}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        {rightIcon}
      </TouchableOpacity>
    );
  };

  const renderTitle = () => {
    if (children) {
      return children;
    }

    if (!title) {
      return null;
    }

    return (
      <View style={[styles.titleContainer, alignmentStyles]}>
        <Text style={[styles.title, titleStyle]} numberOfLines={1}>
          {title}
        </Text>
      </View>
    );
  };

  const HeaderContent = (
    <View style={[styles.container, variantStyles, containerStyle]}>
      <StatusBar
        backgroundColor={statusBarBackgroundColor}
        barStyle={statusBarStyle}
        translucent={variant === 'transparent'}
      />
      
      <View style={[styles.content, contentStyle]}>
        {renderLeft()}
        {renderTitle()}
        {renderRight()}
      </View>
    </View>
  );

  if (safeArea) {
    return (
      <SafeAreaView style={variantStyles}>
        {HeaderContent}
      </SafeAreaView>
    );
  }

  return HeaderContent;
};

const styles = StyleSheet.create({
  container: {
    height: 56,
    justifyContent: 'center',
  },
  
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    height: '100%',
  },
  
  // Variants
  default: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  
  transparent: {
    backgroundColor: 'transparent',
  },
  
  gradient: {
    backgroundColor: 'transparent',
  },
  
  // Alignment
  alignLeft: {
    alignItems: 'flex-start',
    paddingLeft: 60,
  },
  
  alignCenter: {
    alignItems: 'center',
  },
  
  alignRight: {
    alignItems: 'flex-end',
    paddingRight: 60,
  },
  
  sideContainer: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  emptySide: {
    width: 40,
  },
  
  titleContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 8,
  },
  
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
});

export default Header;