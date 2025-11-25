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
import { Button } from '../../components/common';
import Icon from '../../components/common/Icon';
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

        {/* Today's Outfit Card */}
        <View style={styles.todayCard}>
          <Text style={styles.sectionLabel}>TODAY'S OUTFIT</Text>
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
                      <Icon name="shirt-outline" size={28} color="#8E8E93" />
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
                      <Icon name="layers-outline" size={28} color="#8E8E93" />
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
                      <Icon name="footsteps-outline" size={28} color="#8E8E93" />
                    </View>
                  )}
                  <Text style={styles.itemLabel}>Shoes</Text>
                </View>
              </View>

              {/* Outfit Tags */}
              <View style={styles.outfitTags}>
                <Text style={styles.outfitTagText}>
                  {todaysOutfit.style || 'Casual'} • {todaysOutfit.occasion || 'Everyday'}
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
              <Icon name="sparkles-outline" size={48} color="#8E8E93" />
              <Text style={styles.emptyText}>No outfit planned for today</Text>
              <Button
                title="Generate Outfit"
                onPress={() => navigation.navigate('OutfitsTab' as never)}
                variant="primary"
                size="medium"
                style={{ marginTop: 16 }}
              />
            </View>
          )}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>QUICK ACTIONS</Text>

          <TouchableOpacity
            style={styles.quickAction}
            onPress={() => navigation.navigate('WardrobeTab' as never, { screen: 'Camera' })}
          >
            <Text style={styles.quickActionText}>Add Item</Text>
            <Icon name="chevron-forward" size={20} color="#8E8E93" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickAction}
            onPress={() => navigation.navigate('OutfitsTab' as never)}
          >
            <Text style={styles.quickActionText}>Plan This Week</Text>
            <Icon name="chevron-forward" size={20} color="#8E8E93" />
          </TouchableOpacity>
        </View>

        {/* This Week */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>THIS WEEK</Text>
          <View style={styles.weekContainer}>
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => {
              const isToday = index === (new Date().getDay() + 6) % 7;
              const hasOutfit = index < 3;
              return (
                <View key={day} style={styles.dayItem}>
                  <Text style={[styles.dayLabel, isToday && styles.dayLabelToday]}>
                    {day}
                  </Text>
                  <View
                    style={[
                      styles.dayDot,
                      hasOutfit && styles.dayDotPlanned,
                      isToday && styles.dayDotToday,
                    ]}
                  />
                </View>
              );
            })}
          </View>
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
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  greetingSection: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 16,
  },
  greeting: {
    fontSize: 17,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
  },
  date: {
    fontSize: 13,
    color: '#8E8E93',
  },
  todayCard: {
    marginHorizontal: 16,
    marginBottom: 24,
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#8E8E93',
    letterSpacing: 0.5,
    marginBottom: 16,
  },
  outfitPreview: {},
  outfitItems: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  outfitItem: {
    alignItems: 'center',
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#F5F5F7',
  },
  itemPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#F5F5F7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemLabel: {
    fontSize: 13,
    color: '#6B6B7B',
    marginTop: 8,
  },
  outfitTags: {
    alignItems: 'center',
    marginBottom: 16,
  },
  outfitTagText: {
    fontSize: 15,
    color: '#6B6B7B',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
  outfitButton: {
    flex: 1,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyText: {
    fontSize: 16,
    color: '#6B6B7B',
    marginTop: 12,
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  quickAction: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  quickActionText: {
    fontSize: 17,
    color: '#000000',
  },
  weekContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayItem: {
    alignItems: 'center',
  },
  dayLabel: {
    fontSize: 13,
    color: '#6B6B7B',
    marginBottom: 8,
    fontWeight: '500',
  },
  dayLabelToday: {
    color: '#007AFF',
  },
  dayDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E5E5EA',
  },
  dayDotPlanned: {
    backgroundColor: '#007AFF',
  },
  dayDotToday: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});

export default HomeScreen;
