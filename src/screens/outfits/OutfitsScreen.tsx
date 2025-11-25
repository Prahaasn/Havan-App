import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity, Alert } from 'react-native';
import { Button, EmptyState } from '../../components/common';
import Icon from '../../components/common/Icon';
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

    await new Promise((resolve) => setTimeout(resolve, 1500));

    try {
      const outfit = generateOutfit(wardrobeItems, filters);

      if (outfit) {
        addGeneratedOutfit(outfit);
        setModalVisible(false);
        setActiveTab('generated');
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
        <TouchableOpacity style={styles.generateButton} onPress={handleOpenGenerator}>
          <Icon name="sparkles-outline" size={20} color="#FFFFFF" />
          <Text style={styles.generateButtonText}>Generate</Text>
        </TouchableOpacity>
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
          icon={<Icon name="sparkles-outline" size={64} color="#8E8E93" />}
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
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000000',
  },
  generateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#007AFF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  generateButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#E5E5EA',
  },
  tabActive: {
    borderBottomColor: '#007AFF',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8E8E93',
  },
  tabTextActive: {
    color: '#007AFF',
  },
  list: {
    paddingHorizontal: 16,
  },
});

export default OutfitsScreen;
