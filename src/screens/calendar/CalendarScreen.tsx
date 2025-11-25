import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { theme } from '../../theme';
import { Card, Button } from '../../components/common';
import { format, addDays } from 'date-fns';

const CalendarScreen = () => {
  const today = new Date();
  const days = Array.from({ length: 7 }, (_, i) => addDays(today, i));

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Calendar</Text>
        <Button title="Today" onPress={() => {}} variant="ghost" size="small" />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {days.map((date, index) => (
          <View key={index} style={styles.daySection}>
            <Text style={styles.dayTitle}>
              {format(date, 'EEEE, MMM d')}
            </Text>

            {index < 3 ? (
              <Card style={styles.outfitCard}>
                <Text style={styles.placeholder}>Outfit planned</Text>
                <View style={styles.cardActions}>
                  <Button title="Edit" onPress={() => {}} variant="secondary" size="small" />
                  <Button
                    title="Confirm"
                    onPress={() => {}}
                    variant="primary"
                    size="small"
                    style={{ marginLeft: theme.spacing.sm }}
                  />
                </View>
              </Card>
            ) : (
              <Card style={styles.outfitCard}>
                <Text style={styles.emptyText}>No outfit planned</Text>
                <Button
                  title="Plan Outfit"
                  onPress={() => {}}
                  variant="secondary"
                  size="small"
                  fullWidth
                  style={{ marginTop: theme.spacing.md }}
                />
              </Card>
            )}
          </View>
        ))}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.screenPadding,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  title: {
    ...theme.typography.title1,
    color: theme.colors.text.primary,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.screenPadding,
  },
  daySection: {
    marginBottom: theme.spacing.xl,
  },
  dayTitle: {
    ...theme.typography.headline,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  outfitCard: {
    padding: theme.spacing.lg,
  },
  placeholder: {
    ...theme.typography.body,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  cardActions: {
    flexDirection: 'row',
  },
  emptyText: {
    ...theme.typography.body,
    color: theme.colors.text.tertiary,
  },
});

export default CalendarScreen;
