import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Button } from '../../components/common';
import Icon from '../../components/common/Icon';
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
        <View style={styles.profileCard}>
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
        </View>

        {/* Settings Section */}
        <Text style={styles.sectionTitle}>SETTINGS</Text>

        <TouchableOpacity style={styles.settingRow}>
          <Icon name="color-palette-outline" size={22} color="#000000" />
          <Text style={styles.settingText}>Style Preferences</Text>
          <Icon name="chevron-forward" size={20} color="#8E8E93" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingRow}>
          <Icon name="notifications-outline" size={22} color="#000000" />
          <Text style={styles.settingText}>Notifications</Text>
          <Icon name="chevron-forward" size={20} color="#8E8E93" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingRow}>
          <Icon name="help-circle-outline" size={22} color="#000000" />
          <Text style={styles.settingText}>Help & Support</Text>
          <Icon name="chevron-forward" size={20} color="#8E8E93" />
        </TouchableOpacity>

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
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 24,
  },
  profileCard: {
    alignItems: 'center',
    paddingVertical: 24,
    backgroundColor: '#F5F5F7',
    borderRadius: 16,
    marginBottom: 32,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  name: {
    fontSize: 22,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
  },
  email: {
    fontSize: 16,
    color: '#6B6B7B',
    marginBottom: 24,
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
    fontSize: 22,
    fontWeight: '600',
    color: '#007AFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    color: '#8E8E93',
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: '#8E8E93',
    letterSpacing: 0.5,
    marginBottom: 12,
    marginTop: 8,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
    gap: 12,
  },
  settingText: {
    flex: 1,
    fontSize: 17,
    color: '#000000',
  },
});

export default ProfileScreen;
