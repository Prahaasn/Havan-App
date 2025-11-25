import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import { theme } from '../../theme';
import { Button, Icon } from '../../components/common';
import { ICON_NAMES } from '../../constants/icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../navigation/types';
import { ColorPreference } from '../../types';

type ColorPreferenceScreenProps = {
  navigation: NativeStackNavigationProp<OnboardingStackParamList, 'ColorPreference'>;
};

const colorOptions: ColorPreference[] = [
  { name: 'Black', hex: '#000000' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Gray', hex: '#808080' },
  { name: 'Navy', hex: '#000080' },
  { name: 'Blue', hex: '#0000FF' },
  { name: 'Light Blue', hex: '#87CEEB' },
  { name: 'Red', hex: '#FF0000' },
  { name: 'Maroon', hex: '#800000' },
  { name: 'Green', hex: '#00FF00' },
  { name: 'Olive', hex: '#808000' },
  { name: 'Yellow', hex: '#FFFF00' },
  { name: 'Orange', hex: '#FFA500' },
  { name: 'Brown', hex: '#A52A2A' },
  { name: 'Beige', hex: '#F5F5DC' },
  { name: 'Pink', hex: '#FFC0CB' },
  { name: 'Purple', hex: '#800080' },
  { name: 'Teal', hex: '#008080' },
  { name: 'Burgundy', hex: '#800020' },
];

const ColorPreferenceScreen: React.FC<ColorPreferenceScreenProps> = ({ navigation }) => {
  const [selectedColors, setSelectedColors] = useState<string[]>([]);

  const toggleColor = (colorName: string) => {
    ReactNativeHapticFeedback.trigger('selection');

    if (selectedColors.includes(colorName)) {
      setSelectedColors(selectedColors.filter((c) => c !== colorName));
    } else {
      setSelectedColors([...selectedColors, colorName]);
    }
  };

  const handleContinue = () => {
    // TODO: Save selected colors to onboarding data store
    navigation.navigate('BodyType');
  };

  const canContinue = selectedColors.length >= 1;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <View style={styles.progressContainer}>
          <View style={[styles.progressDot, styles.progressDotActive]} />
          <View style={[styles.progressDot, styles.progressDotActive]} />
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
        <Text style={styles.title}>Colors you like to wear</Text>
        <Text style={styles.subtitle}>
          Select the colors you feel most comfortable wearing
        </Text>

        <View style={styles.colorsGrid}>
          {colorOptions.map((color) => {
            const isSelected = selectedColors.includes(color.name);
            const isLight = ['White', 'Light Blue', 'Yellow', 'Beige', 'Pink'].includes(color.name);

            return (
              <TouchableOpacity
                key={color.name}
                onPress={() => toggleColor(color.name)}
                activeOpacity={0.8}
                style={styles.colorItem}
              >
                <View
                  style={[
                    styles.colorSwatch,
                    { backgroundColor: color.hex },
                    isSelected && styles.colorSwatchSelected,
                    isLight && styles.colorSwatchLight,
                  ]}
                >
                  {isSelected && (
                    <View style={styles.checkmarkContainer}>
                      <Icon
                        name={ICON_NAMES.CHECKMARK}
                        size={20}
                        color={isLight ? '#000000' : '#FFFFFF'}
                      />
                    </View>
                  )}
                </View>
                <Text style={styles.colorName}>{color.name}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={styles.bottomContainer}>
        <Text style={styles.selectedCount}>
          {selectedColors.length} color{selectedColors.length !== 1 ? 's' : ''} selected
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
  colorsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.lg,
    justifyContent: 'space-between',
  },
  colorItem: {
    width: '22%',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  colorSwatch: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginBottom: theme.spacing.sm,
    borderWidth: 3,
    borderColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  colorSwatchLight: {
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  colorSwatchSelected: {
    borderColor: theme.colors.accent.primary,
    borderWidth: 3,
    ...theme.effects.shadow.glow,
  },
  checkmarkContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  checkmarkDark: {
    color: '#000000',
  },
  colorName: {
    ...theme.typography.small,
    color: theme.colors.text.secondary,
    textAlign: 'center',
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

export default ColorPreferenceScreen;
