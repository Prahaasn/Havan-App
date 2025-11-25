import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { theme } from '../../theme';
import { Button, Chip, Modal } from '../common';
import Icon from '../common/Icon';
import { ICON_NAMES } from '../../constants/icons';
import { OutfitStyle, OutfitOccasion } from '../../types';

interface OutfitGeneratorModalProps {
  visible: boolean;
  onClose: () => void;
  onGenerate: (filters: GeneratorFilters) => void;
  isGenerating?: boolean;
}

export interface GeneratorFilters {
  style?: OutfitStyle;
  occasion?: OutfitOccasion;
  weather?: 'hot' | 'warm' | 'cool' | 'cold';
  includeColors?: string[];
  excludeItems?: string[];
}

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const OutfitGeneratorModal: React.FC<OutfitGeneratorModalProps> = ({
  visible,
  onClose,
  onGenerate,
  isGenerating = false,
}) => {
  const [selectedStyle, setSelectedStyle] = useState<OutfitStyle | undefined>();
  const [selectedOccasion, setSelectedOccasion] = useState<OutfitOccasion | undefined>();
  const [selectedWeather, setSelectedWeather] = useState<
    'hot' | 'warm' | 'cool' | 'cold' | undefined
  >();

  const styles: Array<{ label: string; value: OutfitStyle; icon: string }> = [
    { label: 'Casual', value: 'casual', icon: ICON_NAMES.STYLE_CASUAL },
    { label: 'Smart Casual', value: 'smart-casual', icon: ICON_NAMES.STYLE_SMART_CASUAL },
    { label: 'Formal', value: 'formal', icon: ICON_NAMES.STYLE_FORMAL },
    { label: 'Streetwear', value: 'streetwear', icon: ICON_NAMES.STYLE_STREETWEAR },
    { label: 'Athletic', value: 'athletic', icon: ICON_NAMES.SHOES },
    { label: 'Techwear', value: 'techwear', icon: ICON_NAMES.STYLE_TECHWEAR },
  ];

  const occasions: Array<{ label: string; value: OutfitOccasion; icon: string }> = [
    { label: 'Everyday', value: 'everyday', icon: ICON_NAMES.OCCASION_EVERYDAY },
    { label: 'Work/School', value: 'work', icon: ICON_NAMES.OCCASION_WORK },
    { label: 'Party', value: 'party', icon: ICON_NAMES.OCCASION_PARTY },
    { label: 'Date', value: 'date', icon: ICON_NAMES.OCCASION_DATE },
    { label: 'Sports', value: 'sports', icon: ICON_NAMES.OCCASION_SPORTS },
    { label: 'Formal Event', value: 'formal-event', icon: ICON_NAMES.OCCASION_FORMAL },
  ];

  const weather: Array<{ label: string; value: 'hot' | 'warm' | 'cool' | 'cold'; icon: string }> =
    [
      { label: 'Hot', value: 'hot', icon: ICON_NAMES.WEATHER_HOT },
      { label: 'Warm', value: 'warm', icon: ICON_NAMES.WEATHER_WARM },
      { label: 'Cool', value: 'cool', icon: ICON_NAMES.WEATHER_COOL },
      { label: 'Cold', value: 'cold', icon: ICON_NAMES.WEATHER_COLD },
    ];

  const handleGenerate = () => {
    const filters: GeneratorFilters = {
      style: selectedStyle,
      occasion: selectedOccasion,
      weather: selectedWeather,
    };
    onGenerate(filters);
  };

  const handleReset = () => {
    setSelectedStyle(undefined);
    setSelectedOccasion(undefined);
    setSelectedWeather(undefined);
  };

  const hasFilters = selectedStyle || selectedOccasion || selectedWeather;

  return (
    <Modal visible={visible} onClose={onClose} title="Generate Outfit">
      <ScrollView
        style={modalStyles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Style Section */}
        <View style={modalStyles.section}>
          <View style={modalStyles.sectionHeader}>
            <Text style={modalStyles.sectionTitle}>Style</Text>
            <Text style={modalStyles.sectionSubtitle}>Optional</Text>
          </View>
          <View style={modalStyles.optionsGrid}>
            {styles.map((style) => {
              const isSelected = selectedStyle === style.value;
              return (
                <TouchableOpacity
                  key={style.value}
                  onPress={() =>
                    setSelectedStyle(isSelected ? undefined : style.value)
                  }
                  style={[
                    modalStyles.optionCard,
                    isSelected && modalStyles.optionCardSelected,
                  ]}
                  activeOpacity={0.7}
                >
                  <Icon
                    name={style.icon}
                    size="lg"
                    color={isSelected ? theme.colors.accent.primary : theme.colors.text.tertiary}
                  />
                  <Text
                    style={[
                      modalStyles.optionLabel,
                      isSelected && modalStyles.optionLabelSelected,
                    ]}
                  >
                    {style.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Occasion Section */}
        <View style={modalStyles.section}>
          <View style={modalStyles.sectionHeader}>
            <Text style={modalStyles.sectionTitle}>Occasion</Text>
            <Text style={modalStyles.sectionSubtitle}>Optional</Text>
          </View>
          <View style={modalStyles.optionsGrid}>
            {occasions.map((occasion) => {
              const isSelected = selectedOccasion === occasion.value;
              return (
                <TouchableOpacity
                  key={occasion.value}
                  onPress={() =>
                    setSelectedOccasion(isSelected ? undefined : occasion.value)
                  }
                  style={[
                    modalStyles.optionCard,
                    isSelected && modalStyles.optionCardSelected,
                  ]}
                  activeOpacity={0.7}
                >
                  <Icon
                    name={occasion.icon}
                    size="lg"
                    color={isSelected ? theme.colors.accent.primary : theme.colors.text.tertiary}
                  />
                  <Text
                    style={[
                      modalStyles.optionLabel,
                      isSelected && modalStyles.optionLabelSelected,
                    ]}
                  >
                    {occasion.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Weather Section */}
        <View style={modalStyles.section}>
          <View style={modalStyles.sectionHeader}>
            <Text style={modalStyles.sectionTitle}>Weather</Text>
            <Text style={modalStyles.sectionSubtitle}>Optional</Text>
          </View>
          <View style={modalStyles.weatherRow}>
            {weather.map((w) => {
              const isSelected = selectedWeather === w.value;
              return (
                <TouchableOpacity
                  key={w.value}
                  onPress={() =>
                    setSelectedWeather(isSelected ? undefined : w.value)
                  }
                  style={[
                    modalStyles.weatherCard,
                    isSelected && modalStyles.weatherCardSelected,
                  ]}
                  activeOpacity={0.7}
                >
                  <Icon
                    name={w.icon}
                    size="xl"
                    color={isSelected ? theme.colors.accent.primary : theme.colors.text.tertiary}
                  />
                  <Text
                    style={[
                      modalStyles.weatherLabel,
                      isSelected && modalStyles.weatherLabelSelected,
                    ]}
                  >
                    {w.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Info Text */}
        <View style={modalStyles.infoContainer}>
          <Icon name={ICON_NAMES.AI_MAGIC} size="md" color={theme.colors.accent.primary} style={{ marginRight: theme.spacing.sm }} />
          <Text style={modalStyles.infoText}>
            {hasFilters
              ? 'AI will generate an outfit based on your preferences'
              : 'Leave filters empty for a random surprise outfit'}
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      <View style={modalStyles.actions}>
        {hasFilters && (
          <Button
            title="Clear Filters"
            onPress={handleReset}
            variant="ghost"
            size="large"
            style={{ marginBottom: theme.spacing.sm }}
            fullWidth
          />
        )}
        <Button
          title={isGenerating ? 'Generating...' : 'Generate Outfit'}
          onPress={handleGenerate}
          variant="primary"
          size="large"
          loading={isGenerating}
          disabled={isGenerating}
          fullWidth
        />
      </View>
    </Modal>
  );
};

const modalStyles = StyleSheet.create({
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.screenPadding,
  },
  section: {
    marginBottom: theme.spacing.xxl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    ...theme.typography.headline,
    color: theme.colors.text.primary,
  },
  sectionSubtitle: {
    ...theme.typography.caption,
    color: theme.colors.text.tertiary,
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  optionCard: {
    width: '48%',
    padding: theme.spacing.md,
    borderRadius: theme.spacing.radiusMd,
    backgroundColor: theme.colors.background.card,
    borderWidth: 2,
    borderColor: theme.colors.border,
    alignItems: 'center',
    minHeight: 90,
    justifyContent: 'center',
  },
  optionCardSelected: {
    borderColor: theme.colors.accent.primary,
    backgroundColor: `${theme.colors.accent.primary}15`,
  },
  optionIcon: {
    fontSize: 28,
    marginBottom: theme.spacing.xs,
  },
  optionLabel: {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
    textAlign: 'center',
  },
  optionLabelSelected: {
    color: theme.colors.accent.primary,
    fontWeight: '600',
  },
  weatherRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  weatherCard: {
    flex: 1,
    padding: theme.spacing.md,
    borderRadius: theme.spacing.radiusMd,
    backgroundColor: theme.colors.background.card,
    borderWidth: 2,
    borderColor: theme.colors.border,
    alignItems: 'center',
  },
  weatherCardSelected: {
    borderColor: theme.colors.accent.primary,
    backgroundColor: `${theme.colors.accent.primary}15`,
  },
  weatherIcon: {
    fontSize: 24,
    marginBottom: theme.spacing.xs,
  },
  weatherLabel: {
    ...theme.typography.caption,
    color: theme.colors.text.secondary,
    textAlign: 'center',
  },
  weatherLabelSelected: {
    color: theme.colors.accent.primary,
    fontWeight: '600',
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.lg,
    borderRadius: theme.spacing.radiusMd,
    backgroundColor: theme.colors.background.secondary,
    marginBottom: theme.spacing.md,
  },
  infoIcon: {
    fontSize: 24,
    marginRight: theme.spacing.md,
  },
  infoText: {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
    flex: 1,
  },
  actions: {
    padding: theme.spacing.screenPadding,
    paddingTop: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
});

export default OutfitGeneratorModal;
