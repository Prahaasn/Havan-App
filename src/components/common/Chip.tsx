import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import { theme } from '../../theme';

interface ChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  icon?: React.ReactNode;
  style?: ViewStyle;
}

const Chip: React.FC<ChipProps> = ({ label, selected, onPress, icon, style }) => {
  const handlePress = () => {
    ReactNativeHapticFeedback.trigger('selection', {
      enableVibrateFallback: true,
      ignoreAndroidSystemSettings: false,
    });
    onPress();
  };

  const chipStyle: ViewStyle = {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.spacing.radiusFull,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: selected ? 'transparent' : theme.colors.border,
    backgroundColor: selected ? 'transparent' : theme.colors.glass,
  };

  const textStyle: TextStyle = {
    ...theme.typography.caption,
    fontWeight: '600',
    color: selected ? theme.colors.text.primary : theme.colors.text.secondary,
    marginLeft: icon ? theme.spacing.xs : 0,
  };

  if (selected) {
    return (
      <TouchableOpacity
        onPress={handlePress}
        activeOpacity={0.8}
        style={[chipStyle, style]}
      >
        <LinearGradient
          colors={theme.colors.gradient.primary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFill}
        />
        {icon}
        <Text style={textStyle}>{label}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.8}
      style={[chipStyle, style]}
    >
      {icon}
      <Text style={textStyle}>{label}</Text>
    </TouchableOpacity>
  );
};

export default Chip;
