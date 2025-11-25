import React from 'react';
import { View, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import LinearGradient from 'react-native-linear-gradient';
import { theme } from '../../theme';

export type CardVariant = 'default' | 'glow' | 'outlined';

interface CardProps {
  children: React.ReactNode;
  variant?: CardVariant;
  padding?: number;
  onPress?: () => void;
  style?: ViewStyle;
}

const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  padding = theme.spacing.cardPadding,
  onPress,
  style,
}) => {
  const cardStyle: ViewStyle = {
    borderRadius: theme.spacing.radiusLg,
    padding,
    overflow: 'hidden',
  };

  const variantStyles: Record<CardVariant, ViewStyle> = {
    default: {
      backgroundColor: theme.colors.background.card,
      borderWidth: 1,
      borderColor: theme.colors.border,
      ...theme.effects.shadow.medium,
    },
    glow: {
      backgroundColor: theme.colors.background.card,
      borderWidth: 1,
      borderColor: theme.colors.accent.primary,
    },
    outlined: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
  };

  const Container = onPress ? TouchableOpacity : View;

  // For glow variant, wrap in outer container with shadow
  if (variant === 'glow') {
    return (
      <View style={[{ borderRadius: theme.spacing.radiusLg }, theme.effects.shadow.glow, style]}>
        <Container
          onPress={onPress}
          activeOpacity={onPress ? 0.9 : 1}
          style={[cardStyle, variantStyles[variant]]}
        >
          <LinearGradient
            colors={['rgba(0, 212, 255, 0.1)', 'transparent']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
            pointerEvents="none"
          />
          {children}
        </Container>
      </View>
    );
  }

  return (
    <Container
      onPress={onPress}
      activeOpacity={onPress ? 0.9 : 1}
      style={[cardStyle, variantStyles[variant], style]}
    >
      {children}
    </Container>
  );
};

export default Card;
