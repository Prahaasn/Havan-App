import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../../theme';
import { Button, EmptyState, Chip } from '../../components/common';
import Icon from '../../components/common/Icon';
import { ICON_NAMES } from '../../constants/icons';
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
    getCategoryCount,
  } = useWardrobeStore();

  const filteredItems = getFilteredItems();

  const categories: Array<{ label: string; value: ClothingCategory | 'all' }> = [
    { label: 'All', value: 'all' },
    { label: 'Tops', value: 'top' },
    { label: 'Bottoms', value: 'bottom' },
    { label: 'Shoes', value: 'shoes' },
    { label: 'Outerwear', value: 'outerwear' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Wardrobe</Text>
        <View style={styles.headerActions}>
          <Button
            title="Camera"
            onPress={() => navigation.navigate('Camera')}
            variant="secondary"
            size="small"
            icon={<Icon name={ICON_NAMES.CAMERA} size="sm" color={theme.colors.text.primary} />}
            style={{ marginRight: theme.spacing.sm }}
          />
          <Button
            title="Add"
            onPress={() => navigation.navigate('AddItem')}
            variant="primary"
            size="small"
            icon={<Icon name={ICON_NAMES.ADD} size="sm" color={theme.colors.text.primary} />}
          />
        </View>
      </View>

      {/* Category Filter */}
      <View style={styles.filterContainer}>
        <FlatList
          horizontal
          data={categories}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.value}
          renderItem={({ item }) => (
            <Chip
              label={item.label}
              selected={selectedCategory === item.value}
              onPress={() => setSelectedCategory(item.value)}
              style={{ marginRight: theme.spacing.sm }}
            />
          )}
        />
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
          icon={<Icon name={ICON_NAMES.EMPTY_WARDROBE} size="xxl" color={theme.colors.text.tertiary} />}
          title="No items yet"
          description="Start building your wardrobe by adding your first clothing item"
          actionLabel="Add First Item"
          onActionPress={() => {}}
        />
      )}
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
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterContainer: {
    paddingHorizontal: theme.spacing.screenPadding,
    paddingVertical: theme.spacing.md,
  },
  grid: {
    paddingHorizontal: theme.spacing.screenPadding,
  },
  row: {
    justifyContent: 'space-between',
  },
  itemContainer: {
    width: '48%',
  },
});

export default WardrobeScreen;
