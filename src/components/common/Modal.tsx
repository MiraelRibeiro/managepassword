import React, { useEffect } from 'react';
import {
  Modal as RNModal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

type ModalSize = 'small' | 'medium' | 'large' | 'fullscreen';
type ModalPosition = 'center' | 'bottom';

interface ModalProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: ModalSize;
  position?: ModalPosition;
  showCloseButton?: boolean;
  closeOnBackdropPress?: boolean;
  showHeader?: boolean;
  containerStyle?: ViewStyle;
  contentStyle?: ViewStyle;
  headerStyle?: ViewStyle;
  titleStyle?: TextStyle;
  animationType?: 'none' | 'slide' | 'fade';
  transparent?: boolean;
}

const Modal: React.FC<ModalProps> = ({
  visible,
  onClose,
  title,
  children,
  size = 'medium',
  position = 'center',
  showCloseButton = true,
  closeOnBackdropPress = true,
  showHeader = true,
  containerStyle,
  contentStyle,
  headerStyle,
  titleStyle,
  animationType = 'fade',
  transparent = true,
}) => {
  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return { width: width * 0.8, maxHeight: height * 0.4 };
      case 'medium':
        return { width: width * 0.9, maxHeight: height * 0.7 };
      case 'large':
        return { width: width * 0.95, maxHeight: height * 0.85 };
      case 'fullscreen':
        return { width: width, height: height };
      default:
        return { width: width * 0.9, maxHeight: height * 0.7 };
    }
  };

  const getPositionStyles = () => {
    switch (position) {
      case 'bottom':
        return styles.bottomPosition;
      case 'center':
      default:
        return styles.centerPosition;
    }
  };

  const sizeStyles = getSizeStyles();
  const positionStyles = getPositionStyles();

  const handleBackdropPress = () => {
    if (closeOnBackdropPress) {
      onClose();
    }
  };

  // Close modal on Android back button press
  useEffect(() => {
    const backAction = () => {
      if (visible) {
        onClose();
        return true;
      }
      return false;
    };

    // Removed BackHandler as it's not in the imports
    // Add BackHandler from react-native if needed
    // BackHandler.addEventListener('hardwareBackPress', backAction);
    
    return () => {
      // BackHandler.removeEventListener('hardwareBackPress', backAction);
    };
  }, [visible, onClose]);

  return (
    <RNModal
      visible={visible}
      transparent={transparent}
      animationType={animationType}
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <TouchableOpacity
          style={styles.backdrop}
          activeOpacity={1}
          onPress={handleBackdropPress}
        >
          <TouchableOpacity
            style={[
              styles.container,
              sizeStyles,
              positionStyles,
              containerStyle,
            ]}
            activeOpacity={1}
            onPress={(e) => e.stopPropagation()}
          >
            {showHeader && (title || showCloseButton) && (
              <View style={[styles.header, headerStyle]}>
                {title && (
                  <Text style={[styles.title, titleStyle]}>{title}</Text>
                )}
                {showCloseButton && (
                  <TouchableOpacity
                    style={styles.closeButton}
                    onPress={onClose}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  >
                    <Ionicons name="close" size={24} color="#666" />
                  </TouchableOpacity>
                )}
              </View>
            )}

            <ScrollView
              style={[styles.content, contentStyle]}
              showsVerticalScrollIndicator={false}
              bounces={false}
            >
              {children}
            </ScrollView>
          </TouchableOpacity>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </RNModal>
  );
};

const styles = StyleSheet.create({
  keyboardAvoidingView: {
    flex: 1,
  },
  
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    maxWidth: 500,
  },
  
  centerPosition: {
    marginHorizontal: 20,
  },
  
  bottomPosition: {
    position: 'absolute',
    bottom: 0,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    flex: 1,
    marginRight: 10,
  },
  
  closeButton: {
    padding: 4,
  },
  
  content: {
    maxHeight: '100%',
  },
});

export default Modal;