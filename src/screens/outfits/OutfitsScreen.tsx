import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity, Alert } from 'react-native';
import { theme } from '../../theme';
import { Button, EmptyState } from '../../components/common';
import Icon from '../../components/common/Icon';
import { ICON_NAMES } from '../../constants/icons';
import { useOutfitStore, useWardrobeStore } from '../../store';
import OutfitCard from '../../components/outfits/OutfitCard';
import OutfitGeneratorModal, {
  GeneratorFilters,
} from '../../components/outfits/OutfitGeneratorModal';
import { generateOutfit } from '../../utils/outfitGenerator';

const OutfitsScreen = () => {
  const [activeTab, setActiveTab] = useState<'saved' | 'generated'>('saved');
  const [modalVisible, setModalVisible] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const { savedOutfits, generatedOutfits, addGeneratedOutfit } = useOutfitStore();
  const { items: wardrobeItems } = useWardrobeStore();

  const outfits = activeTab === 'saved' ? savedOutfits : generatedOutfits;

  const handleOpenGenerator = () => {
    // Check if user has enough items
    if (wardrobeItems.length < 3) {
      Alert.alert(
        'Not Enough Items',
        'Add at least 3 clothing items to your wardrobe to generate outfits.',
        [{ text: 'OK' }]
      );
      return;
    }
    setModalVisible(true);
  };

  const handleGenerate = async (filters: GeneratorFilters) => {
    setIsGenerating(true);

    // Simulate AI processing time
    await new Promise((resolve) => setTimeout(resolve, 1500));

    try {
      const outfit = generateOutfit(wardrobeItems, filters);

      if (outfit) {
        addGeneratedOutfit(outfit);
        setModalVisible(false);
        setActiveTab('generated'); // Switch to generated tab to show the new outfit
        Alert.alert('Success!', `Created "${outfit.name}"`, [{ text: 'OK' }]);
      } else {
        Alert.alert(
          'Could Not Generate',
          'Not enough matching items in your wardrobe. Try different filters or add more items.',
          [{ text: 'OK' }]
        );
      }
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to generate outfit', [
        { text: 'OK' },
      ]);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Outfits</Text>
        <Button
          title="Generate"
          onPress={handleOpenGenerator}
          variant="primary"
          size="small"
          icon={<Icon name={ICON_NAMES.AI_MAGIC} size="sm" color={theme.colors.text.primary} />}
        />
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'saved' && styles.tabActive]}
          onPress={() => setActiveTab('saved')}
        >
          <Text style={[styles.tabText, activeTab === 'saved' && styles.tabTextActive]}>
            Saved
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'generated' && styles.tabActive]}
          onPress={() => setActiveTab('generated')}
        >
          <Text style={[styles.tabText, activeTab === 'generated' && styles.tabTextActive]}>
            Generated
          </Text>
        </TouchableOpacity>
      </View>

      {/* Outfits List */}
      {outfits.length > 0 ? (
        <FlatList
          data={outfits}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <OutfitCard outfit={item} onPress={() => {}} />
          )}
          ListFooterComponent={<View style={{ height: 100 }} />}
        />
      ) : (
        <EmptyState
          icon={<Icon name={ICON_NAMES.EMPTY_OUTFITS} size="xxl" color={theme.colors.text.tertiary} />}
          title="No outfits yet"
          description={
            activeTab === 'saved'
              ? 'Save your favorite outfits for quick access'
              : 'Generate AI-powered outfit suggestions'
          }
          actionLabel={activeTab === 'saved' ? 'Create Outfit' : 'Generate Outfit'}
          onActionPress={handleOpenGenerator}
        />
      )}

      {/* Outfit Generator Modal */}
      <OutfitGeneratorModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onGenerate={handleGenerate}
        isGenerating={isGenerating}
      />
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
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.screenPadding,
    marginBottom: theme.spacing.lg,
  },
  tab: {
    flex: 1,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: theme.colors.accent.primary,
  },
  tabText: {
    ...theme.typography.headline,
    color: theme.colors.text.tertiary,
  },
  tabTextActive: {
    color: theme.colors.accent.primary,
  },
  list: {
    paddingHorizontal: theme.spacing.screenPadding,
  },
});

export default OutfitsScreen;
