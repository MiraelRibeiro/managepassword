import React, { useState } from "react";
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TextInputProps,
  ViewStyle,
  TextStyle,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  labelStyle?: TextStyle;
  errorStyle?: TextStyle;
  showPasswordToggle?: boolean;
  variant?: "default" | "outline" | "filled";
  size?: "small" | "medium" | "large";
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  leftIcon,
  rightIcon,
  containerStyle,
  inputStyle,
  labelStyle,
  errorStyle,
  showPasswordToggle = false,
  variant = "default",
  size = "medium",
  secureTextEntry,
  value,
  onChangeText,
  onBlur,
  onFocus,
  ...rest
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const getVariantStyles = () => {
    switch (variant) {
      case "outline":
        return {
          container: styles.outlineContainer,
          input: styles.outlineInput,
          focused: styles.outlineFocused,
        };
      case "filled":
        return {
          container: styles.filledContainer,
          input: styles.filledInput,
          focused: styles.filledFocused,
        };
      default:
        return {
          container: styles.defaultContainer,
          input: styles.defaultInput,
          focused: styles.defaultFocused,
        };
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case "small":
        return {
          container: styles.smallContainer,
          input: styles.smallInput,
          label: styles.smallLabel,
        };
      case "large":
        return {
          container: styles.largeContainer,
          input: styles.largeInput,
          label: styles.largeLabel,
        };
      default:
        return {
          container: styles.mediumContainer,
          input: styles.mediumInput,
          label: styles.mediumLabel,
        };
    }
  };

  const variantStyles = getVariantStyles();
  const sizeStyles = getSizeStyles();

  const containerCombinedStyle = [
    styles.baseContainer,
    variantStyles.container,
    sizeStyles.container,
    isFocused ? variantStyles.focused : null,
    error ? styles.errorContainer : null,
    containerStyle,
  ];

  const inputCombinedStyle = [
    styles.baseInput,
    variantStyles.input,
    sizeStyles.input,
    leftIcon ? styles.inputWithLeftIcon : null,
    (rightIcon || showPasswordToggle) ? styles.inputWithRightIcon : null,
    inputStyle,
  ];

  const labelCombinedStyle = [
    styles.baseLabel,
    sizeStyles.label,
    error ? styles.errorLabel : null,
    labelStyle,
  ];

  const errorCombinedStyle = [styles.baseError, errorStyle];

  const handleFocus = (e: any) => {
    setIsFocused(true);
    if (onFocus) onFocus(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);
    if (onBlur) onBlur(e);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <View style={styles.wrapper}>
      {label && <Text style={labelCombinedStyle}>{label}</Text>}

      <View style={containerCombinedStyle}>
        {leftIcon && (
          <View style={[styles.icon, styles.leftIcon]}>{leftIcon}</View>
        )}

        <TextInput
          style={inputCombinedStyle}
          value={value}
          onChangeText={onChangeText}
          onFocus={handleFocus}
          onBlur={handleBlur}
          secureTextEntry={secureTextEntry && !showPassword}
          placeholderTextColor="#999"
          selectionColor="#007AFF"
          {...rest}
        />

        {showPasswordToggle ? (
          <TouchableOpacity
            style={[styles.icon, styles.rightIcon]}
            onPress={togglePasswordVisibility}
          >
            <Ionicons
              name={showPassword ? "eye-off-outline" : "eye-outline"}
              size={20}
              color="#666"
            />
          </TouchableOpacity>
        ) : rightIcon ? (
          <View style={[styles.icon, styles.rightIcon]}>{rightIcon}</View>
        ) : null}
      </View>

      {error && <Text style={errorCombinedStyle}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: 8,
    width: "100%",
  },

  baseContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    borderWidth: 1,
  },

  baseInput: {
    flex: 1,
    color: "#333",
  },

  baseLabel: {
    marginBottom: 6,
    fontWeight: "500",
    color: "#555",
  },

  baseError: {
    marginTop: 4,
    color: "#DC3545",
    fontSize: 12,
    fontWeight: "500",
  },

  // Variants
  defaultContainer: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E0E0E0",
  },
  defaultInput: {
    backgroundColor: "#FFFFFF",
  },
  defaultFocused: {
    borderColor: "#007AFF",
    shadowColor: "#007AFF",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },

  outlineContainer: {
    backgroundColor: "transparent",
    borderColor: "#007AFF",
  },
  outlineInput: {
    backgroundColor: "transparent",
  },
  outlineFocused: {
    borderWidth: 2,
  },

  filledContainer: {
    backgroundColor: "#F8F9FA",
    borderColor: "transparent",
  },
  filledInput: {
    backgroundColor: "#F8F9FA",
  },
  filledFocused: {
    backgroundColor: "#FFFFFF",
    borderColor: "#007AFF",
  },

  // Sizes
  smallContainer: {
    height: 40,
    paddingHorizontal: 12,
  },
  smallInput: {
    fontSize: 14,
  },
  smallLabel: {
    fontSize: 12,
  },

  mediumContainer: {
    height: 48,
    paddingHorizontal: 16,
  },
  mediumInput: {
    fontSize: 16,
  },
  mediumLabel: {
    fontSize: 14,
  },

  largeContainer: {
    height: 56,
    paddingHorizontal: 20,
  },
  largeInput: {
    fontSize: 18,
  },
  largeLabel: {
    fontSize: 16,
  },

  // Modifiers
  inputWithLeftIcon: {
    paddingLeft: 0,
  },

  inputWithRightIcon: {
    paddingRight: 0,
  },

  errorContainer: {
    borderColor: "#DC3545",
  },

  errorLabel: {
    color: "#DC3545",
  },

  icon: {
    padding: 8,
  },

  leftIcon: {
    marginRight: 4,
  },

  rightIcon: {
    marginLeft: 4,
  },
});

export default Input;
