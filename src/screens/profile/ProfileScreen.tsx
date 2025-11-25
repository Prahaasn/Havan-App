import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { theme } from '../../theme';
import { Card, Button } from '../../components/common';
import { useAuthStore } from '../../store';

const ProfileScreen = () => {
  const { user, signOut } = useAuthStore();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Profile</Text>

        {/* Profile Header */}
        <Card style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.name?.charAt(0).toUpperCase() || '?'}
            </Text>
          </View>
          <Text style={styles.name}>{user?.name || 'User'}</Text>
          <Text style={styles.email}>{user?.email}</Text>

          <View style={styles.statsContainer}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{user?.stats.totalItems || 0}</Text>
              <Text style={styles.statLabel}>Items</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{user?.stats.totalOutfits || 0}</Text>
              <Text style={styles.statLabel}>Outfits</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{user?.stats.currentStreak || 0}</Text>
              <Text style={styles.statLabel}>Day Streak</Text>
            </View>
          </View>
        </Card>

        {/* Settings Section */}
        <Text style={styles.sectionTitle}>SETTINGS</Text>
        <Card onPress={() => {}} style={styles.settingCard}>
          <Text style={styles.settingText}>Style Preferences</Text>
        </Card>
        <Card onPress={() => {}} style={styles.settingCard}>
          <Text style={styles.settingText}>Notifications</Text>
        </Card>
        <Card onPress={() => {}} style={styles.settingCard}>
          <Text style={styles.settingText}>Dark Mode</Text>
        </Card>

        {/* Account Section */}
        <Text style={styles.sectionTitle}>ACCOUNT</Text>
        <Button
          title="Sign Out"
          onPress={signOut}
          variant="danger"
          size="medium"
          fullWidth
        />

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
  scrollContent: {
    paddingHorizontal: theme.spacing.screenPadding,
    paddingTop: theme.spacing.lg,
  },
  title: {
    ...theme.typography.title1,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xl,
  },
  profileCard: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xl,
    marginBottom: theme.spacing.sectionGap,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: theme.colors.accent.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  avatarText: {
    ...theme.typography.display,
    color: theme.colors.text.primary,
  },
  name: {
    ...theme.typography.title2,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  email: {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.xl,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    ...theme.typography.title2,
    color: theme.colors.accent.primary,
    marginBottom: theme.spacing.xs,
  },
  statLabel: {
    ...theme.typography.caption,
    color: theme.colors.text.tertiary,
  },
  sectionTitle: {
    ...theme.typography.small,
    color: theme.colors.accent.primary,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: theme.spacing.md,
  },
  settingCard: {
    marginBottom: theme.spacing.md,
  },
  settingText: {
    ...theme.typography.headline,
    color: theme.colors.text.primary,
  },
});

export default ProfileScreen;
