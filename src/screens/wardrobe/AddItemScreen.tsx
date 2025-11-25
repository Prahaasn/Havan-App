import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../../theme';
import { Button, Input, Chip } from '../../components/common';
import Icon from '../../components/common/Icon';
import { ICON_NAMES } from '../../constants/icons';
import { useWardrobeStore } from '../../store';
import { ClothingCategory, ClothingSize, ClothingColor } from '../../types';
import uuid from 'react-native-uuid';

interface AddItemScreenProps {
  navigation: any; // TODO: Type this properly
}

const categories: { label: string; value: ClothingCategory }[] = [
  { label: 'Top', value: 'top' },
  { label: 'Bottom', value: 'bottom' },
  { label: 'Shoes', value: 'shoes' },
  { label: 'Outerwear', value: 'outerwear' },
  { label: 'Accessory', value: 'accessory' },
];

const sizes: ClothingSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'];

const colorOptions: ClothingColor[] = [
  { name: 'Black', hex: '#000000' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Gray', hex: '#808080' },
  { name: 'Navy', hex: '#000080' },
  { name: 'Blue', hex: '#0000FF' },
  { name: 'Red', hex: '#FF0000' },
  { name: 'Green', hex: '#008000' },
  { name: 'Yellow', hex: '#FFFF00' },
  { name: 'Brown', hex: '#8B4513' },
  { name: 'Beige', hex: '#F5F5DC' },
];

const AddItemScreen: React.FC<AddItemScreenProps> = ({ navigation }) => {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState<ClothingCategory>('top');
  const [size, setSize] = useState<ClothingSize>('M');
  const [selectedColors, setSelectedColors] = useState<ClothingColor[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  const { addItem } = useWardrobeStore();

  const handlePickImage = async () => {
    try {
      // TODO: Implement image picker using react-native-image-picker
      // For now, show alert
      Alert.alert(
        'Add Photo',
        'Choose photo source:',
        [
          {
            text: 'Camera',
            onPress: () => navigation.navigate('Camera'),
          },
          {
            text: 'Photo Library',
            onPress: () => {
              // TODO: Open image picker library
              Alert.alert('Image Picker', 'react-native-image-picker will be integrated here');
            },
          },
          {
            text: 'Cancel',
            style: 'cancel',
          },
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  const toggleColor = (color: ClothingColor) => {
    if (selectedColors.find(c => c.name === color.name)) {
      setSelectedColors(selectedColors.filter(c => c.name !== color.name));
    } else {
      setSelectedColors([...selectedColors, color]);
    }
  };

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Missing Information', 'Please enter an item name');
      return;
    }

    if (selectedColors.length === 0) {
      Alert.alert('Missing Information', 'Please select at least one color');
      return;
    }

    setIsSaving(true);

    try {
      const newItem = {
        id: uuid.v4() as string,
        userId: 'temp-user-id', // TODO: Get from auth store
        name: name.trim(),
        brand: brand.trim() || undefined,
        category,
        size,
        colors: selectedColors,
        imageUrl: imageUri || undefined,
        timesWorn: 0,
        isFavorite: false,
        tags: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      // Add to local store
      addItem(newItem);

      // TODO: Save to Supabase

      Alert.alert('Success', 'Item added to your wardrobe!', [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to add item');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButtonContainer}>
          <Icon name={ICON_NAMES.CLOSE} size="md" color={theme.colors.text.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Item</Text>
        <View style={{ width: 32 }} />
      </View>

      {/* Content */}
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Photo Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>PHOTO (OPTIONAL)</Text>
          <TouchableOpacity
            style={styles.photoContainer}
            onPress={handlePickImage}
            activeOpacity={0.7}
          >
            {imageUri ? (
              <Image source={{ uri: imageUri }} style={styles.photoImage} />
            ) : (
              <View style={styles.photoPlaceholder}>
                <Icon name={ICON_NAMES.CAMERA} size="xxl" color={theme.colors.text.tertiary} />
                <Text style={styles.photoText}>Add Photo</Text>
                <Text style={styles.photoSubtext}>Tap to take or select</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Basic Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>BASIC INFO</Text>
          <Input
            label="Item Name"
            placeholder="e.g., Black Hoodie"
            value={name}
            onChangeText={setName}
          />
          <Input
            label="Brand (Optional)"
            placeholder="e.g., Nike"
            value={brand}
            onChangeText={setBrand}
          />
        </View>

        {/* Category */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>CATEGORY</Text>
          <View style={styles.chipsContainer}>
            {categories.map((cat) => (
              <Chip
                key={cat.value}
                label={cat.label}
                selected={category === cat.value}
                onPress={() => setCategory(cat.value)}
                style={styles.chip}
              />
            ))}
          </View>
        </View>

        {/* Size */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>SIZE</Text>
          <View style={styles.chipsContainer}>
            {sizes.map((s) => (
              <Chip
                key={s}
                label={s}
                selected={size === s}
                onPress={() => setSize(s)}
                style={styles.sizeChip}
              />
            ))}
          </View>
        </View>

        {/* Colors */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>COLORS</Text>
          <View style={styles.colorsGrid}>
            {colorOptions.map((color) => {
              const isSelected = selectedColors.find(c => c.name === color.name);
              const isLight = ['White', 'Yellow', 'Beige'].includes(color.name);

              return (
                <TouchableOpacity
                  key={color.name}
                  onPress={() => toggleColor(color)}
                  style={styles.colorItem}
                >
                  <View
                    style={[
                      styles.colorSwatch,
                      { backgroundColor: color.hex },
                      isSelected && styles.colorSwatchSelected,
                      isLight && styles.colorSwatchLight,
                    ]}
                  >
                    {isSelected && (
                      <Icon
                        name={ICON_NAMES.CHECKMARK}
                        size={20}
                        color={isLight ? '#000000' : '#FFFFFF'}
                      />
                    )}
                  </View>
                  <Text style={styles.colorName}>{color.name}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={styles.bottomContainer}>
        <Button
          title={isSaving ? 'Saving...' : 'Add to Wardrobe'}
          onPress={handleSave}
          variant="primary"
          size="large"
          fullWidth
          loading={isSaving}
          disabled={isSaving}
        />
      </View>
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.screenPadding,
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  backButtonContainer: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    ...theme.typography.headline,
    color: theme.colors.text.primary,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: theme.spacing.xxxl,
  },
  section: {
    paddingHorizontal: theme.spacing.screenPadding,
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    ...theme.typography.small,
    color: theme.colors.accent.primary,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: theme.spacing.md,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  chip: {
    marginRight: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
  sizeChip: {
    minWidth: 50,
    marginRight: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
  colorsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.md,
  },
  colorItem: {
    width: '18%',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  colorSwatch: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginBottom: theme.spacing.xs,
    borderWidth: 2,
    borderColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  colorSwatchLight: {
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  colorSwatchSelected: {
    borderColor: theme.colors.accent.primary,
    borderWidth: 2,
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  checkmarkDark: {
    color: '#000000',
  },
  colorName: {
    ...theme.typography.small,
    color: theme.colors.text.tertiary,
    textAlign: 'center',
  },
  photoContainer: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: theme.spacing.radiusLg,
    backgroundColor: theme.colors.background.card,
    borderWidth: 2,
    borderColor: theme.colors.border,
    borderStyle: 'dashed',
    overflow: 'hidden',
  },
  photoPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  photoIcon: {
    fontSize: 48,
    marginBottom: theme.spacing.md,
  },
  photoText: {
    ...theme.typography.headline,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  photoSubtext: {
    ...theme.typography.caption,
    color: theme.colors.text.tertiary,
  },
  photoImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  bottomContainer: {
    padding: theme.spacing.screenPadding,
    paddingBottom: theme.spacing.xl,
    backgroundColor: theme.colors.background.primary,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
});

export default AddItemScreen;
