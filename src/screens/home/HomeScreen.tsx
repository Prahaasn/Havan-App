import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../../theme';
import { Card, Button } from '../../components/common';
import Icon from '../../components/common/Icon';
import { ICON_NAMES } from '../../constants/icons';
import { useCalendarStore, useAuthStore, useOutfitStore } from '../../store';

const HomeScreen = () => {
  const navigation = useNavigation();
  const { user } = useAuthStore();
  const { getTodaysPlan } = useCalendarStore();
  const { generatedOutfits } = useOutfitStore();

  const todaysPlan = getTodaysPlan();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getFormattedDate = () => {
    const date = new Date();
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    });
  };

  const todaysOutfit = todaysPlan?.outfit || generatedOutfits[0];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Greeting Section */}
        <View style={styles.greetingSection}>
          <Text style={styles.greeting}>
            {getGreeting()}, {user?.name || 'there'}
          </Text>
          <Text style={styles.date}>{getFormattedDate()}</Text>
        </View>

        {/* Today's Fit Card */}
        <Card variant="glow" style={styles.todayCard}>
          <Text style={styles.sectionTitle}>TODAY'S FIT</Text>
          {todaysOutfit ? (
            <View style={styles.outfitPreview}>
              {/* Outfit Items Row */}
              <View style={styles.outfitItems}>
                {/* Top */}
                <View style={styles.outfitItem}>
                  {todaysOutfit.items?.find((i) => i.category === 'top')?.imageUrl ? (
                    <Image
                      source={{
                        uri: todaysOutfit.items.find((i) => i.category === 'top')?.imageUrl,
                      }}
                      style={styles.itemImage}
                    />
                  ) : (
                    <View style={styles.itemPlaceholder}>
                      <Icon name={ICON_NAMES.SHIRT} size="lg" color={theme.colors.text.tertiary} />
                    </View>
                  )}
                  <Text style={styles.itemLabel}>Top</Text>
                </View>

                {/* Bottom */}
                <View style={styles.outfitItem}>
                  {todaysOutfit.items?.find((i) => i.category === 'bottom')?.imageUrl ? (
                    <Image
                      source={{
                        uri: todaysOutfit.items.find((i) => i.category === 'bottom')?.imageUrl,
                      }}
                      style={styles.itemImage}
                    />
                  ) : (
                    <View style={styles.itemPlaceholder}>
                      <Icon name={ICON_NAMES.PANTS} size="lg" color={theme.colors.text.tertiary} />
                    </View>
                  )}
                  <Text style={styles.itemLabel}>Bottom</Text>
                </View>

                {/* Shoes */}
                <View style={styles.outfitItem}>
                  {todaysOutfit.items?.find((i) => i.category === 'shoes')?.imageUrl ? (
                    <Image
                      source={{
                        uri: todaysOutfit.items.find((i) => i.category === 'shoes')?.imageUrl,
                      }}
                      style={styles.itemImage}
                    />
                  ) : (
                    <View style={styles.itemPlaceholder}>
                      <Icon name={ICON_NAMES.SHOES} size="lg" color={theme.colors.text.tertiary} />
                    </View>
                  )}
                  <Text style={styles.itemLabel}>Shoes</Text>
                </View>
              </View>

              {/* Outfit Info */}
              <View style={styles.outfitInfo}>
                <Text style={styles.outfitStyle}>{todaysOutfit.style || 'Casual'}</Text>
                <Text style={styles.outfitOccasion}>
                  {todaysOutfit.occasion || 'Everyday'}
                </Text>
              </View>

              {/* Action Buttons */}
              <View style={styles.actionButtons}>
                <Button
                  title="Regenerate"
                  onPress={() => {}}
                  variant="secondary"
                  size="small"
                  style={styles.outfitButton}
                />
                <Button
                  title="Confirm"
                  onPress={() => {}}
                  variant="primary"
                  size="small"
                  style={styles.outfitButton}
                />
              </View>
            </View>
          ) : (
            <View style={styles.emptyState}>
              <Icon
                name={ICON_NAMES.EMPTY_OUTFITS}
                size="xxl"
                color={theme.colors.text.tertiary}
              />
              <Text style={styles.emptyText}>No outfit planned for today</Text>
              <Button
                title="Generate Outfit"
                onPress={() => navigation.navigate('OutfitsTab' as never)}
                variant="primary"
                size="medium"
                style={{ marginTop: theme.spacing.md }}
              />
            </View>
          )}
        </Card>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>QUICK ACTIONS</Text>

          <TouchableOpacity
            style={styles.quickAction}
            onPress={() => navigation.navigate('WardrobeTab' as never, { screen: 'Camera' })}
          >
            <View style={styles.quickActionIcon}>
              <Icon name={ICON_NAMES.CAMERA} size="md" color={theme.colors.accent.primary} />
            </View>
            <Text style={styles.quickActionText}>Add Item</Text>
            <Icon
              name={ICON_NAMES.CHEVRON_FORWARD}
              size="sm"
              color={theme.colors.text.tertiary}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickAction}
            onPress={() => navigation.navigate('OutfitsTab' as never)}
          >
            <View style={styles.quickActionIcon}>
              <Icon name={ICON_NAMES.AI_MAGIC} size="md" color={theme.colors.accent.primary} />
            </View>
            <Text style={styles.quickActionText}>Generate Outfit</Text>
            <Icon
              name={ICON_NAMES.CHEVRON_FORWARD}
              size="sm"
              color={theme.colors.text.tertiary}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickAction}
            onPress={() => navigation.navigate('CalendarTab' as never)}
          >
            <View style={styles.quickActionIcon}>
              <Icon name={ICON_NAMES.CALENDAR} size="md" color={theme.colors.accent.primary} />
            </View>
            <Text style={styles.quickActionText}>Plan Week</Text>
            <Icon
              name={ICON_NAMES.CHEVRON_FORWARD}
              size="sm"
              color={theme.colors.text.tertiary}
            />
          </TouchableOpacity>
        </View>

        {/* This Week */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>THIS WEEK</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.weekScroll}>
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => {
              const isToday = index === new Date().getDay() - 1;
              const hasOutfit = index < 3;
              return (
                <View
                  key={day}
                  style={[styles.dayCard, isToday && styles.dayCardToday]}
                >
                  <Text style={[styles.dayLabel, isToday && styles.dayLabelToday]}>
                    {day}
                  </Text>
                  <View
                    style={[
                      styles.dayIndicator,
                      hasOutfit && styles.dayIndicatorPlanned,
                      isToday && styles.dayIndicatorToday,
                    ]}
                  />
                </View>
              );
            })}
          </ScrollView>
        </View>

        {/* Bottom padding for tab bar */}
        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  greetingSection: {
    paddingHorizontal: theme.spacing.screenPadding,
    paddingTop: theme.spacing.xl,
    paddingBottom: theme.spacing.lg,
  },
  greeting: {
    ...theme.typography.display,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  date: {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
  },
  todayCard: {
    marginHorizontal: theme.spacing.screenPadding,
    marginBottom: theme.spacing.sectionGap,
  },
  sectionTitle: {
    ...theme.typography.small,
    color: theme.colors.accent.primary,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: theme.spacing.md,
  },
  outfitPreview: {
    paddingVertical: theme.spacing.md,
  },
  outfitItems: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: theme.spacing.lg,
  },
  outfitItem: {
    alignItems: 'center',
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: theme.spacing.radiusMd,
    backgroundColor: theme.colors.background.tertiary,
  },
  itemPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: theme.spacing.radiusMd,
    backgroundColor: theme.colors.background.tertiary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderStyle: 'dashed',
  },
  itemLabel: {
    ...theme.typography.caption,
    color: theme.colors.text.secondary,
    marginTop: theme.spacing.xs,
  },
  outfitInfo: {
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  outfitStyle: {
    ...theme.typography.title3,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  outfitOccasion: {
    ...theme.typography.caption,
    color: theme.colors.text.secondary,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: theme.spacing.md,
  },
  outfitButton: {
    flex: 1,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xxl,
  },
  emptyText: {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
    marginTop: theme.spacing.md,
  },
  section: {
    paddingHorizontal: theme.spacing.screenPadding,
    marginBottom: theme.spacing.sectionGap,
  },
  quickAction: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.background.card,
    paddingVertical: theme.spacing.lg,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.spacing.radiusMd,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  quickActionIcon: {
    width: 40,
    height: 40,
    borderRadius: theme.spacing.radiusSm,
    backgroundColor: `${theme.colors.accent.primary}15`,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  quickActionText: {
    ...theme.typography.headline,
    color: theme.colors.text.primary,
    flex: 1,
  },
  weekScroll: {
    marginHorizontal: -theme.spacing.screenPadding,
    paddingHorizontal: theme.spacing.screenPadding,
  },
  dayCard: {
    alignItems: 'center',
    marginRight: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.spacing.radiusSm,
  },
  dayCardToday: {
    backgroundColor: theme.colors.background.tertiary,
  },
  dayLabel: {
    ...theme.typography.caption,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.sm,
    fontWeight: '600',
  },
  dayLabelToday: {
    color: theme.colors.accent.primary,
  },
  dayIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.background.tertiary,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  dayIndicatorPlanned: {
    backgroundColor: theme.colors.accent.primary,
    borderColor: theme.colors.accent.primary,
  },
  dayIndicatorToday: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});

export default HomeScreen;
