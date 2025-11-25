import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { theme } from '../../theme';
import { Button, Card } from '../../components/common';
import Icon from '../../components/common/Icon';
import { ICON_NAMES, IconName } from '../../constants/icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../navigation/types';
import { OutfitStyle } from '../../types';

type StyleSelectionScreenProps = {
  navigation: NativeStackNavigationProp<OnboardingStackParamList, 'StyleSelection'>;
};

interface StyleOption {
  id: OutfitStyle;
  name: string;
  icon: IconName;
  description: string;
  gradient: string[];
}

const styles_data: StyleOption[] = [
  {
    id: 'casual',
    name: 'Casual',
    icon: ICON_NAMES.STYLE_CASUAL,
    description: 'Everyday comfort: tees, jeans, sneakers',
    gradient: ['#007AFF', '#0051D5'],
  },
  {
    id: 'streetwear',
    name: 'Streetwear',
    icon: ICON_NAMES.STYLE_STREETWEAR,
    description: 'Urban style: hoodies, joggers, high-tops',
    gradient: ['#FF3B5C', '#FF6B85'],
  },
  {
    id: 'athleisure',
    name: 'Athleisure',
    icon: ICON_NAMES.STYLE_ATHLEISURE,
    description: 'Athletic wear: tech fabrics, trainers',
    gradient: ['#00FF85', '#00D4A0'],
  },
  {
    id: 'smart-casual',
    name: 'Smart Casual',
    icon: ICON_NAMES.STYLE_SMART_CASUAL,
    description: 'Elevated basics: chinos, button-ups',
    gradient: ['#7B61FF', '#5E45FF'],
  },
  {
    id: 'skate',
    name: 'Skate',
    icon: ICON_NAMES.STYLE_SKATE,
    description: 'Skate culture: graphic tees, loose fits',
    gradient: ['#FFB800', '#FF9500'],
  },
  {
    id: 'minimal',
    name: 'Minimal',
    icon: ICON_NAMES.STYLE_MINIMAL,
    description: 'Clean & simple: monochrome basics',
    gradient: ['#6B6B7B', '#A0A0B0'],
  },
];

const StyleSelectionScreen: React.FC<StyleSelectionScreenProps> = ({ navigation }) => {
  const [selectedStyles, setSelectedStyles] = useState<OutfitStyle[]>([]);

  const toggleStyle = (styleId: OutfitStyle) => {
    if (selectedStyles.includes(styleId)) {
      setSelectedStyles(selectedStyles.filter((s) => s !== styleId));
    } else {
      // Limit to 3 selections
      if (selectedStyles.length < 3) {
        setSelectedStyles([...selectedStyles, styleId]);
      }
    }
  };

  const handleContinue = () => {
    // TODO: Save selected styles to onboarding data store
    navigation.navigate('ColorPreference');
  };

  const canContinue = selectedStyles.length >= 1;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <View style={styles.progressContainer}>
          <View style={[styles.progressDot, styles.progressDotActive]} />
          <View style={styles.progressDot} />
          <View style={styles.progressDot} />
          <View style={styles.progressDot} />
        </View>
        <View style={{ width: 32 }} />
      </View>

      {/* Content */}
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>What's your vibe?</Text>
        <Text style={styles.subtitle}>
          Pick 1-3 styles that match your personality
        </Text>

        <View style={styles.stylesGrid}>
          {styles_data.map((style) => {
            const isSelected = selectedStyles.includes(style.id);

            return (
              <TouchableOpacity
                key={style.id}
                onPress={() => toggleStyle(style.id)}
                activeOpacity={0.8}
                style={styles.styleCardContainer}
              >
                <View
                  style={[
                    styles.styleCard,
                    isSelected && styles.styleCardSelected,
                  ]}
                >
                  {isSelected && (
                    <LinearGradient
                      colors={style.gradient}
                      style={StyleSheet.absoluteFill}
                    />
                  )}
                  <View style={styles.styleIconContainer}>
                    <Icon
                      name={style.icon}
                      size="lg"
                      color={isSelected ? theme.colors.text.primary : theme.colors.accent.primary}
                    />
                  </View>
                  <Text style={styles.styleName}>{style.name}</Text>
                  <Text
                    style={[
                      styles.styleDescription,
                      isSelected && styles.styleDescriptionSelected,
                    ]}
                  >
                    {style.description}
                  </Text>
                  {isSelected && (
                    <View style={styles.checkmark}>
                      <Icon name={ICON_NAMES.CHECKMARK} size={20} color={theme.colors.accent.primary} />
                    </View>
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={styles.bottomContainer}>
        <Text style={styles.selectedCount}>
          {selectedStyles.length} of 3 selected
        </Text>
        <Button
          title="Continue"
          onPress={handleContinue}
          variant="primary"
          size="large"
          fullWidth
          disabled={!canContinue}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.screenPadding,
    paddingVertical: theme.spacing.md,
  },
  backButton: {
    fontSize: 32,
    color: theme.colors.text.primary,
    width: 32,
  },
  progressContainer: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.background.tertiary,
  },
  progressDotActive: {
    backgroundColor: theme.colors.accent.primary,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: theme.spacing.screenPadding,
    paddingBottom: theme.spacing.xxxl,
  },
  title: {
    ...theme.typography.display,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.sm,
  },
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.xl,
  },
  stylesGrid: {
    gap: theme.spacing.md,
  },
  styleCardContainer: {
    marginBottom: theme.spacing.md,
  },
  styleCard: {
    padding: theme.spacing.xl,
    borderRadius: theme.spacing.radiusLg,
    backgroundColor: theme.colors.background.card,
    borderWidth: 2,
    borderColor: theme.colors.border,
    overflow: 'hidden',
  },
  styleCardSelected: {
    borderColor: 'transparent',
    ...theme.effects.shadow.glow,
  },
  styleIconContainer: {
    marginBottom: theme.spacing.md,
  },
  styleIcon: {
    fontSize: 48,
  },
  styleName: {
    ...theme.typography.title3,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  styleDescription: {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
  },
  styleDescriptionSelected: {
    color: theme.colors.text.primary,
  },
  checkmark: {
    position: 'absolute',
    top: theme.spacing.md,
    right: theme.spacing.md,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkText: {
    color: theme.colors.text.primary,
    fontSize: 18,
    fontWeight: '700',
  },
  bottomContainer: {
    padding: theme.spacing.screenPadding,
    paddingBottom: theme.spacing.xl,
    backgroundColor: theme.colors.background.primary,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  selectedCount: {
    ...theme.typography.caption,
    color: theme.colors.text.tertiary,
    textAlign: 'center',
    marginBottom: theme.spacing.md,
  },
});

export default StyleSelectionScreen;
