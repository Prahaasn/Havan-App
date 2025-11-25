import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../../theme';
import { Button } from '../../components/common';
import Icon from '../../components/common/Icon';
import { ICON_NAMES, IconName } from '../../constants/icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../navigation/types';
import { UserGoal } from '../../types';

type GoalsScreenProps = {
  navigation: NativeStackNavigationProp<OnboardingStackParamList, 'Goals'>;
};

interface GoalOption {
  id: UserGoal;
  icon: IconName;
  title: string;
  description: string;
}

const goals: GoalOption[] = [
  {
    id: 'save-time',
    icon: ICON_NAMES.GOAL_TIME,
    title: 'Save time getting dressed',
    description: 'Quick outfit suggestions for busy mornings',
  },
  {
    id: 'discover-styles',
    icon: ICON_NAMES.GOAL_DISCOVER,
    title: 'Discover new styles',
    description: 'Explore different looks and find your vibe',
  },
  {
    id: 'use-everything',
    icon: ICON_NAMES.GOAL_USE,
    title: 'Use everything I own',
    description: 'Make sure nothing sits unworn in your closet',
  },
  {
    id: 'plan-ahead',
    icon: ICON_NAMES.GOAL_PLAN,
    title: 'Plan outfits ahead',
    description: 'Organize your week and never repeat outfits',
  },
];

const GoalsScreen: React.FC<GoalsScreenProps> = ({ navigation }) => {
  const [selectedGoals, setSelectedGoals] = useState<UserGoal[]>([]);

  const toggleGoal = (goalId: UserGoal) => {
    if (selectedGoals.includes(goalId)) {
      setSelectedGoals(selectedGoals.filter((g) => g !== goalId));
    } else {
      setSelectedGoals([...selectedGoals, goalId]);
    }
  };

  const handleContinue = () => {
    // TODO: Save goals to onboarding data store
    navigation.navigate('SignUp');
  };

  const canContinue = selectedGoals.length >= 1;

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
          <View style={[styles.progressDot, styles.progressDotActive]} />
        </View>
        <View style={{ width: 32 }} />
      </View>

      {/* Content */}
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>What do you want to achieve?</Text>
        <Text style={styles.subtitle}>
          Select all that apply
        </Text>

        <View style={styles.goalsContainer}>
          {goals.map((goal) => {
            const isSelected = selectedGoals.includes(goal.id);

            return (
              <TouchableOpacity
                key={goal.id}
                onPress={() => toggleGoal(goal.id)}
                activeOpacity={0.8}
                style={[
                  styles.goalCard,
                  isSelected && styles.goalCardSelected,
                ]}
              >
                <View style={styles.goalIconContainer}>
                  <Icon
                    name={goal.icon}
                    size="lg"
                    color={isSelected ? theme.colors.accent.primary : theme.colors.text.tertiary}
                  />
                </View>
                <View style={styles.goalContent}>
                  <Text style={styles.goalTitle}>{goal.title}</Text>
                  <Text style={[
                    styles.goalDescription,
                    isSelected && styles.goalDescriptionSelected
                  ]}>
                    {goal.description}
                  </Text>
                </View>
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
        <Text style={styles.selectedCount}>
          {selectedGoals.length} goal{selectedGoals.length !== 1 ? 's' : ''} selected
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
  goalsContainer: {
    gap: theme.spacing.md,
  },
  goalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.lg,
    borderRadius: theme.spacing.radiusLg,
    backgroundColor: theme.colors.background.card,
    borderWidth: 2,
    borderColor: theme.colors.border,
  },
  goalCardSelected: {
    borderColor: theme.colors.accent.primary,
    ...theme.effects.shadow.glow,
  },
  goalIconContainer: {
    width: 48,
    height: 48,
    borderRadius: theme.spacing.radiusSm,
    backgroundColor: theme.colors.background.tertiary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  goalContent: {
    flex: 1,
  },
  goalTitle: {
    ...theme.typography.headline,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  goalDescription: {
    ...theme.typography.caption,
    color: theme.colors.text.secondary,
  },
  goalDescriptionSelected: {
    color: theme.colors.text.primary,
  },
  checkmark: {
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
  selectedCount: {
    ...theme.typography.caption,
    color: theme.colors.text.tertiary,
    textAlign: 'center',
    marginBottom: theme.spacing.md,
  },
});

export default GoalsScreen;
