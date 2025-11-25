import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../../theme';
import { Button } from '../../components/common';
import Icon from '../../components/common/Icon';
import { ICON_NAMES, IconName } from '../../constants/icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../navigation/types';
import { BodyType } from '../../types';

type BodyTypeScreenProps = {
  navigation: NativeStackNavigationProp<OnboardingStackParamList, 'BodyType'>;
};

interface BodyTypeOption {
  id: BodyType;
  name: string;
  icon: IconName;
  description: string;
}

const bodyTypes: BodyTypeOption[] = [
  {
    id: 'slim',
    name: 'Slim',
    icon: ICON_NAMES.BODY_SLIM,
    description: 'Lean build, narrower frame',
  },
  {
    id: 'regular',
    name: 'Regular',
    icon: ICON_NAMES.BODY_REGULAR,
    description: 'Average build, balanced proportions',
  },
  {
    id: 'athletic',
    name: 'Athletic',
    icon: ICON_NAMES.BODY_ATHLETIC,
    description: 'Muscular build, broad shoulders',
  },
  {
    id: 'plus-size',
    name: 'Plus Size',
    icon: ICON_NAMES.BODY_PLUS,
    description: 'Larger frame, fuller build',
  },
];

const BodyTypeScreen: React.FC<BodyTypeScreenProps> = ({ navigation }) => {
  const [selectedType, setSelectedType] = useState<BodyType | null>(null);

  const handleContinue = () => {
    // TODO: Save body type to onboarding data store
    navigation.navigate('Goals');
  };

  const handleSkip = () => {
    navigation.navigate('Goals');
  };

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
          <View style={[styles.progressDot, styles.progressDotActive]} />
          <View style={styles.progressDot} />
        </View>
        <TouchableOpacity onPress={handleSkip}>
          <Text style={styles.skipButton}>Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Help us fit you better</Text>
        <Text style={styles.subtitle}>
          Optional: This helps us give you better recommendations
        </Text>

        <View style={styles.typesContainer}>
          {bodyTypes.map((type) => {
            const isSelected = selectedType === type.id;

            return (
              <TouchableOpacity
                key={type.id}
                onPress={() => setSelectedType(type.id)}
                activeOpacity={0.8}
                style={[
                  styles.typeCard,
                  isSelected && styles.typeCardSelected,
                ]}
              >
                <Icon
                  name={type.icon}
                  size="xl"
                  color={isSelected ? theme.colors.accent.primary : theme.colors.text.tertiary}
                />
                <Text style={styles.typeName}>{type.name}</Text>
                <Text style={[
                  styles.typeDescription,
                  isSelected && styles.typeDescriptionSelected
                ]}>
                  {type.description}
                </Text>
                {isSelected && (
                  <View style={styles.checkmark}>
                    <Icon name={ICON_NAMES.CHECKMARK} size={20} color={theme.colors.accent.primary} />
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={styles.bottomContainer}>
        <Button
          title={selectedType ? 'Continue' : 'Skip for now'}
          onPress={handleContinue}
          variant="primary"
          size="large"
          fullWidth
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
  skipButton: {
    ...theme.typography.body,
    color: theme.colors.accent.primary,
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
  typesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.md,
    justifyContent: 'space-between',
  },
  typeCard: {
    width: '48%',
    padding: theme.spacing.xl,
    borderRadius: theme.spacing.radiusLg,
    backgroundColor: theme.colors.background.card,
    borderWidth: 2,
    borderColor: theme.colors.border,
    alignItems: 'center',
    minHeight: 180,
  },
  typeCardSelected: {
    borderColor: theme.colors.accent.primary,
    ...theme.effects.shadow.glow,
  },
  typeIcon: {
    fontSize: 48,
    marginBottom: theme.spacing.md,
  },
  typeName: {
    ...theme.typography.headline,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  typeDescription: {
    ...theme.typography.caption,
    color: theme.colors.text.secondary,
    textAlign: 'center',
  },
  typeDescriptionSelected: {
    color: theme.colors.text.primary,
  },
  checkmark: {
    position: 'absolute',
    top: theme.spacing.sm,
    right: theme.spacing.sm,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: theme.colors.accent.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkText: {
    color: theme.colors.text.primary,
    fontSize: 14,
    fontWeight: '700',
  },
  bottomContainer: {
    padding: theme.spacing.screenPadding,
    paddingBottom: theme.spacing.xl,
    backgroundColor: theme.colors.background.primary,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
});

export default BodyTypeScreen;
