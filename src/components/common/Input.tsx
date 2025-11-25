import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
  TextStyle,
  TextInputProps,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { theme } from '../../theme';

interface InputProps extends TextInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onRightIconPress?: () => void;
  containerStyle?: ViewStyle;
}

const Input: React.FC<InputProps> = ({
  value,
  onChangeText,
  placeholder,
  label,
  error,
  icon,
  rightIcon,
  onRightIconPress,
  containerStyle,
  ...textInputProps
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const labelPosition = useSharedValue(value ? 1 : 0);

  const handleFocus = () => {
    setIsFocused(true);
    labelPosition.value = withTiming(1, { duration: 200 });
  };

  const handleBlur = () => {
    setIsFocused(false);
    if (!value) {
      labelPosition.value = withTiming(0, { duration: 200 });
    }
  };

  const handleChangeText = (text: string) => {
    onChangeText(text);
    if (text && labelPosition.value === 0) {
      labelPosition.value = withTiming(1, { duration: 200 });
    }
  };

  const containerStyles: ViewStyle = {
    marginBottom: theme.spacing.lg,
  };

  const inputContainerStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: theme.spacing.radiusMd,
    borderWidth: 1,
    borderColor: error
      ? theme.colors.accent.error
      : isFocused
      ? theme.colors.accent.primary
      : theme.colors.border,
    backgroundColor: theme.colors.glass,
    paddingHorizontal: theme.spacing.inputPadding,
    height: 56,
  };

  const inputStyle: TextStyle = {
    flex: 1,
    ...theme.typography.body,
    color: theme.colors.text.primary,
    paddingTop: label ? theme.spacing.md : 0,
  };

  const labelAnimatedStyle = useAnimatedStyle(() => {
    return {
      position: 'absolute',
      left: icon ? 48 : theme.spacing.inputPadding,
      top: labelPosition.value === 1 ? 8 : 18,
      fontSize: labelPosition.value === 1 ? 11 : 15,
      color:
        labelPosition.value === 1
          ? isFocused
            ? theme.colors.accent.primary
            : theme.colors.text.tertiary
          : theme.colors.text.secondary,
    };
  });

  const errorTextStyle: TextStyle = {
    ...theme.typography.caption,
    color: theme.colors.accent.error,
    marginTop: theme.spacing.xs,
    marginLeft: theme.spacing.inputPadding,
  };

  return (
    <View style={[containerStyles, containerStyle]}>
      <View style={inputContainerStyle}>
        {icon && <View style={{ marginRight: theme.spacing.sm }}>{icon}</View>}
        <View style={{ flex: 1 }}>
          {label && (
            <Animated.Text style={labelAnimatedStyle}>{label}</Animated.Text>
          )}
          <TextInput
            value={value}
            onChangeText={handleChangeText}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder={!label || labelPosition.value === 1 ? '' : placeholder}
            placeholderTextColor={theme.colors.text.tertiary}
            style={inputStyle}
            {...textInputProps}
          />
        </View>
        {rightIcon && (
          <TouchableOpacity onPress={onRightIconPress}>
            {rightIcon}
          </TouchableOpacity>
        )}
      </View>
      {error && <Text style={errorTextStyle}>{error}</Text>}
    </View>
  );
};

export default Input;
