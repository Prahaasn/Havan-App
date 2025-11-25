import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withSequence,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';
import { theme } from '../../theme';
import { Button } from '../../components/common';
import Icon from '../../components/common/Icon';
import { ICON_NAMES } from '../../constants/icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../navigation/types';

const { height } = Dimensions.get('window');

type WelcomeScreenProps = {
  navigation: NativeStackNavigationProp<OnboardingStackParamList, 'Welcome'>;
};

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ navigation }) => {
  const logoScale = useSharedValue(0);
  const logoOpacity = useSharedValue(0);
  const taglineOpacity = useSharedValue(0);
  const taglineY = useSharedValue(20);
  const buttonOpacity = useSharedValue(0);
  const buttonY = useSharedValue(20);

  useEffect(() => {
    // Animate logo
    logoScale.value = withSequence(
      withSpring(1.2, { damping: 8 }),
      withSpring(1, { damping: 10 })
    );
    logoOpacity.value = withTiming(1, { duration: 500 });

    // Animate tagline
    taglineOpacity.value = withDelay(300, withTiming(1, { duration: 500 }));
    taglineY.value = withDelay(300, withSpring(0));

    // Animate button
    buttonOpacity.value = withDelay(600, withTiming(1, { duration: 500 }));
    buttonY.value = withDelay(600, withSpring(0));
  }, []);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: logoScale.value }],
    opacity: logoOpacity.value,
  }));

  const taglineAnimatedStyle = useAnimatedStyle(() => ({
    opacity: taglineOpacity.value,
    transform: [{ translateY: taglineY.value }],
  }));

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    opacity: buttonOpacity.value,
    transform: [{ translateY: buttonY.value }],
  }));

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0A0A0F', '#1A1A24', '#0A0A0F']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      {/* Animated background glow */}
      <View style={styles.glowContainer}>
        <LinearGradient
          colors={['transparent', 'rgba(0, 212, 255, 0.1)', 'transparent']}
          style={styles.glow}
        />
        <LinearGradient
          colors={['transparent', 'rgba(123, 97, 255, 0.1)', 'transparent']}
          style={[styles.glow, { transform: [{ rotate: '45deg' }] }]}
        />
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Logo */}
        <Animated.View style={[styles.logoContainer, logoAnimatedStyle]}>
          <LinearGradient
            colors={theme.colors.gradient.primary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.logoBackground}
          >
            <Text style={styles.logoText}>H</Text>
          </LinearGradient>
          <Text style={styles.brandName}>HAVEN</Text>
        </Animated.View>

        {/* Tagline */}
        <Animated.View style={[styles.taglineContainer, taglineAnimatedStyle]}>
          <Text style={styles.tagline}>Your Closet Optimizer</Text>
          <Text style={styles.description}>
            Organize your wardrobe, discover your style, and never wonder what to wear again.
          </Text>
        </Animated.View>

        {/* Features */}
        <View style={styles.features}>
          {[
            { icon: ICON_NAMES.CAMERA, text: 'Scan & organize your clothes' },
            { icon: ICON_NAMES.AI_MAGIC, text: 'AI-powered outfit suggestions' },
            { icon: ICON_NAMES.CALENDAR, text: 'Plan your week ahead' },
          ].map((feature, index) => (
            <View key={index} style={styles.feature}>
              <View style={styles.featureIconContainer}>
                <Icon name={feature.icon} size="md" color={theme.colors.accent.primary} />
              </View>
              <Text style={styles.featureText}>{feature.text}</Text>
            </View>
          ))}
        </View>

        {/* CTA Button */}
        <Animated.View style={[styles.buttonContainer, buttonAnimatedStyle]}>
          <Button
            title="Get Started"
            onPress={() => navigation.navigate('StyleSelection')}
            variant="primary"
            size="large"
            fullWidth
          />
          <Text style={styles.disclaimer}>
            For teen boys and young men • Ages 14-25
          </Text>
        </Animated.View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  glowContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  glow: {
    position: 'absolute',
    width: height * 0.8,
    height: height * 0.8,
    borderRadius: height * 0.4,
    opacity: 0.3,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.screenPadding,
    justifyContent: 'space-around',
    paddingVertical: theme.spacing.xxxl,
  },
  logoContainer: {
    alignItems: 'center',
  },
  logoBackground: {
    width: 120,
    height: 120,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
    ...theme.effects.shadow.glow,
  },
  logoText: {
    fontSize: 64,
    fontWeight: '800',
    color: theme.colors.text.primary,
  },
  brandName: {
    ...theme.typography.display,
    color: theme.colors.text.primary,
    letterSpacing: 8,
    fontWeight: '800',
  },
  taglineContainer: {
    alignItems: 'center',
  },
  tagline: {
    ...theme.typography.title2,
    color: theme.colors.accent.primary,
    marginBottom: theme.spacing.md,
    textAlign: 'center',
  },
  description: {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    maxWidth: 300,
    lineHeight: 24,
  },
  features: {
    gap: theme.spacing.lg,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.glass,
    padding: theme.spacing.lg,
    borderRadius: theme.spacing.radiusLg,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  featureIconContainer: {
    width: 40,
    height: 40,
    borderRadius: theme.spacing.radiusSm,
    backgroundColor: `${theme.colors.accent.primary}15`,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  featureText: {
    ...theme.typography.body,
    color: theme.colors.text.primary,
    flex: 1,
  },
  buttonContainer: {
    gap: theme.spacing.md,
  },
  disclaimer: {
    ...theme.typography.caption,
    color: theme.colors.text.tertiary,
    textAlign: 'center',
  },
});

export default WelcomeScreen;
