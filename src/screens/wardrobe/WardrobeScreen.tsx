import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Button, EmptyState, Chip } from '../../components/common';
import Icon from '../../components/common/Icon';
import { useWardrobeStore } from '../../store';
import ClothingCard from '../../components/wardrobe/ClothingCard';
import { ClothingCategory } from '../../types';
import { WardrobeStackParamList } from '../../navigation/types';

type WardrobeScreenNavigationProp = NativeStackNavigationProp<
  WardrobeStackParamList,
  'Wardrobe'
>;

type WardrobeScreenProps = {
  navigation: WardrobeScreenNavigationProp;
};

const WardrobeScreen: React.FC<WardrobeScreenProps> = ({ navigation }) => {
  const {
    items,
    selectedCategory,
    setSelectedCategory,
    getFilteredItems,
  } = useWardrobeStore();

  const filteredItems = getFilteredItems();

  const categories: Array<{ label: string; value: ClothingCategory | 'all' }> = [
    { label: 'All', value: 'all' },
    { label: 'Tops', value: 'top' },
    { label: 'Bottoms', value: 'bottom' },
    { label: 'Shoes', value: 'shoes' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Wardrobe</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('Camera')}
        >
          <Icon name="add" size={24} color="#007AFF" />
        </TouchableOpacity>
      </View>

      {/* Category Filter */}
      <View style={styles.filterContainer}>
        {categories.map((item) => (
          <TouchableOpacity
            key={item.value}
            style={[
              styles.filterChip,
              selectedCategory === item.value && styles.filterChipActive,
            ]}
            onPress={() => setSelectedCategory(item.value)}
          >
            <Text
              style={[
                styles.filterChipText,
                selectedCategory === item.value && styles.filterChipTextActive,
              ]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Items Grid */}
      {filteredItems.length > 0 ? (
        <FlatList
          data={filteredItems}
          numColumns={2}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={styles.row}
          renderItem={({ item }) => (
            <View style={styles.itemContainer}>
              <ClothingCard
                item={item}
                onPress={() => navigation.navigate('ItemDetail', { itemId: item.id })}
              />
            </View>
          )}
          ListFooterComponent={<View style={{ height: 100 }} />}
        />
      ) : (
        <EmptyState
          icon={<Icon name="shirt-outline" size={64} color="#8E8E93" />}
          title="No items yet"
          description="Start building your wardrobe by adding your first clothing item"
          actionLabel="Add First Item"
          onActionPress={() => navigation.navigate('Camera')}
        />
      )}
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
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F5F5F7',
  },
  filterChipActive: {
    backgroundColor: '#007AFF',
  },
  filterChipText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B6B7B',
  },
  filterChipTextActive: {
    color: '#FFFFFF',
  },
  grid: {
    paddingHorizontal: 16,
  },
  row: {
    justifyContent: 'space-between',
  },
  itemContainer: {
    width: '48%',
    marginBottom: 16,
  },
});

export default WardrobeScreen;
