import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { theme } from '../../theme';
import { Button, Card, Chip } from '../../components/common';
import Icon from '../../components/common/Icon';
import { ICON_NAMES } from '../../constants/icons';
import { useWardrobeStore } from '../../store';
import { WardrobeStackParamList } from '../../navigation/types';
import { formatDistanceToNow } from 'date-fns';

type ItemDetailScreenNavigationProp = NativeStackNavigationProp<
  WardrobeStackParamList,
  'ItemDetail'
>;

type ItemDetailScreenRouteProp = RouteProp<
  WardrobeStackParamList,
  'ItemDetail'
>;

type ItemDetailScreenProps = {
  navigation: ItemDetailScreenNavigationProp;
  route: ItemDetailScreenRouteProp;
};

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const IMAGE_HEIGHT = SCREEN_WIDTH * 1.2;

const ItemDetailScreen: React.FC<ItemDetailScreenProps> = ({
  navigation,
  route,
}) => {
  const { itemId } = route.params;
  const { items, toggleFavorite, deleteItem } = useWardrobeStore();
  const item = items.find((i) => i.id === itemId);

  if (!item) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Item not found</Text>
          <Button
            title="Go Back"
            onPress={() => navigation.goBack()}
            variant="primary"
          />
        </View>
      </SafeAreaView>
    );
  }

  const handleDelete = () => {
    Alert.alert(
      'Delete Item',
      `Are you sure you want to delete "${item.name}"? This action cannot be undone.`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteItem(item.id);
            navigation.goBack();
          },
        },
      ]
    );
  };

  const handleToggleFavorite = () => {
    toggleFavorite(item.id);
  };

  const getCategoryDisplayName = (category: string) => {
    const names: { [key: string]: string } = {
      top: 'Top',
      bottom: 'Bottom',
      shoes: 'Shoes',
      outerwear: 'Outerwear',
      accessory: 'Accessory',
    };
    return names[category] || category;
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Header with Back and Favorite */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.headerButton}
          >
            <Text style={styles.backButton}>←</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleToggleFavorite}
            style={styles.headerButton}
          >
            <Icon
              name={item.isFavorite ? ICON_NAMES.HEART : ICON_NAMES.HEART_OUTLINE}
              size="md"
              color={item.isFavorite ? '#FF4458' : theme.colors.text.tertiary}
            />
          </TouchableOpacity>
        </View>

        {/* Item Image */}
        <View style={styles.imageContainer}>
          {item.imageUrl ? (
            <Image source={{ uri: item.imageUrl }} style={styles.image} />
          ) : (
            <View style={styles.placeholderImage}>
              <Icon name={ICON_NAMES.SHIRT} size="xxl" color={theme.colors.text.tertiary} />
              <Text style={styles.placeholderText}>No Image</Text>
            </View>
          )}
        </View>

        {/* Item Details */}
        <View style={styles.content}>
          {/* Name and Brand */}
          <View style={styles.titleSection}>
            <Text style={styles.itemName}>{item.name}</Text>
            {item.brand && (
              <Text style={styles.itemBrand}>{item.brand}</Text>
            )}
          </View>

          {/* Category and Size */}
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Category</Text>
              <Text style={styles.infoValue}>
                {getCategoryDisplayName(item.category)}
              </Text>
            </View>
            {item.size && (
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Size</Text>
                <Text style={styles.infoValue}>{item.size}</Text>
              </View>
            )}
          </View>

          {/* Colors */}
          {item.colors && item.colors.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Colors</Text>
              <View style={styles.colorsContainer}>
                {item.colors.map((color, index) => (
                  <View
                    key={index}
                    style={[
                      styles.colorSwatch,
                      { backgroundColor: color },
                      isLightColor(color) && styles.colorSwatchBorder,
                    ]}
                  />
                ))}
              </View>
            </View>
          )}

          {/* Stats */}
          <Card style={styles.statsCard}>
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{item.timesWorn}</Text>
                <Text style={styles.statLabel}>Times Worn</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>
                  {item.lastWorn
                    ? formatDistanceToNow(new Date(item.lastWorn), {
                        addSuffix: true,
                      })
                    : 'Never'}
                </Text>
                <Text style={styles.statLabel}>Last Worn</Text>
              </View>
            </View>
          </Card>

          {/* Tags */}
          {item.tags && item.tags.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Tags</Text>
              <View style={styles.tagsContainer}>
                {item.tags.map((tag, index) => (
                  <Chip
                    key={index}
                    label={tag}
                    selected={false}
                    onPress={() => {}}
                    style={{ marginRight: theme.spacing.sm }}
                  />
                ))}
              </View>
            </View>
          )}

          {/* Product Match (if available) */}
          {item.productMatch && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Product Match</Text>
              <Card style={styles.productCard}>
                <Text style={styles.productName}>
                  {item.productMatch.name}
                </Text>
                {item.productMatch.brand && (
                  <Text style={styles.productBrand}>
                    {item.productMatch.brand}
                  </Text>
                )}
                {item.productMatch.price && (
                  <Text style={styles.productPrice}>
                    ${item.productMatch.price.toFixed(2)}
                  </Text>
                )}
                {item.productMatch.url && (
                  <Button
                    title="View Product"
                    onPress={() => {}}
                    variant="secondary"
                    size="small"
                    fullWidth
                    style={{ marginTop: theme.spacing.md }}
                  />
                )}
              </Card>
            </View>
          )}

          {/* Added Date */}
          <Text style={styles.addedDate}>
            Added {formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      <View style={styles.bottomActions}>
        <Button
          title="Delete"
          onPress={handleDelete}
          variant="danger"
          size="large"
          style={{ flex: 1, marginRight: theme.spacing.sm }}
        />
        <Button
          title="Edit"
          onPress={() => {
            // TODO: Navigate to edit screen
            Alert.alert('Edit', 'Edit functionality coming soon!');
          }}
          variant="primary"
          size="large"
          style={{ flex: 1 }}
        />
      </View>
    </SafeAreaView>
  );
};

// Helper function to detect light colors
const isLightColor = (color: string): boolean => {
  const lightColors = ['#FFFFFF', '#F5F5DC', '#FFE4B5', '#FFF0F5', '#F0E68C'];
  return lightColors.includes(color.toUpperCase());
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.screenPadding,
    paddingTop: theme.spacing.md,
    zIndex: 10,
  },
  headerButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.background.card,
    justifyContent: 'center',
    alignItems: 'center',
    ...theme.effects.shadow.small,
  },
  backButton: {
    fontSize: 24,
    color: theme.colors.text.primary,
  },
  imageContainer: {
    width: SCREEN_WIDTH,
    height: IMAGE_HEIGHT,
    backgroundColor: theme.colors.background.secondary,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  placeholderImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    ...theme.typography.body,
    color: theme.colors.text.tertiary,
  },
  content: {
    padding: theme.spacing.screenPadding,
  },
  titleSection: {
    marginBottom: theme.spacing.xl,
  },
  itemName: {
    ...theme.typography.display,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  itemBrand: {
    ...theme.typography.headline,
    color: theme.colors.text.secondary,
  },
  infoRow: {
    flexDirection: 'row',
    gap: theme.spacing.xl,
    marginBottom: theme.spacing.xl,
  },
  infoItem: {
    flex: 1,
  },
  infoLabel: {
    ...theme.typography.caption,
    color: theme.colors.text.tertiary,
    marginBottom: theme.spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  infoValue: {
    ...theme.typography.headline,
    color: theme.colors.text.primary,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    ...theme.typography.headline,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  colorsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  colorSwatch: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  colorSwatchBorder: {
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  statsCard: {
    marginBottom: theme.spacing.xl,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    ...theme.typography.title1,
    color: theme.colors.accent.primary,
    marginBottom: theme.spacing.xs,
  },
  statLabel: {
    ...theme.typography.caption,
    color: theme.colors.text.tertiary,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: theme.colors.border,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  productCard: {
    padding: theme.spacing.lg,
  },
  productName: {
    ...theme.typography.headline,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  productBrand: {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.xs,
  },
  productPrice: {
    ...theme.typography.title2,
    color: theme.colors.accent.primary,
  },
  addedDate: {
    ...theme.typography.caption,
    color: theme.colors.text.tertiary,
    textAlign: 'center',
    marginTop: theme.spacing.md,
  },
  bottomActions: {
    flexDirection: 'row',
    padding: theme.spacing.screenPadding,
    paddingBottom: theme.spacing.xl,
    backgroundColor: theme.colors.background.primary,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.screenPadding,
  },
  errorText: {
    ...theme.typography.headline,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.xl,
  },
});

export default ItemDetailScreen;
