import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { theme } from '../../theme';
import Card from '../common/Card';
import Icon from '../common/Icon';
import { ICON_NAMES } from '../../constants/icons';
import { ClothingItem } from '../../types';

interface ClothingCardProps {
  item: ClothingItem;
  onPress: () => void;
}

const ClothingCard: React.FC<ClothingCardProps> = ({ item, onPress }) => {
  const categoryIcons: Record<string, string> = {
    top: ICON_NAMES.SHIRT,
    bottom: ICON_NAMES.PANTS,
    shoes: ICON_NAMES.SHOES,
    outerwear: ICON_NAMES.JACKET,
    accessory: ICON_NAMES.HAT,
  };

  return (
    <Card onPress={onPress} padding={0} style={styles.card}>
      <View style={styles.imageContainer}>
        {item.imageUrl || item.localImageUri ? (
          <Image
            source={{ uri: item.imageUrl || item.localImageUri }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.placeholderContainer}>
            <Icon
              name={categoryIcons[item.category] || ICON_NAMES.SHIRT}
              size="xl"
              color={theme.colors.text.tertiary}
            />
          </View>
        )}
        {item.isFavorite && (
          <View style={styles.favoriteBadge}>
            <Icon name={ICON_NAMES.HEART} size={14} color={theme.colors.accent.error} />
          </View>
        )}
      </View>

      <View style={styles.infoContainer}>
        {item.brand && <Text style={styles.brand}>{item.brand}</Text>}
        <Text style={styles.name} numberOfLines={2}>
          {item.name}
        </Text>

        <View style={styles.footer}>
          <View style={styles.colorDots}>
            {item.colors.slice(0, 3).map((color, index) => (
              <View
                key={index}
                style={[
                  styles.colorDot,
                  { backgroundColor: color.hex },
                ]}
              />
            ))}
            {item.colors.length > 3 && (
              <Text style={styles.moreColors}>+{item.colors.length - 3}</Text>
            )}
          </View>

          {item.size && (
            <View style={styles.sizeBadge}>
              <Text style={styles.sizeText}>{item.size}</Text>
            </View>
          )}
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: theme.spacing.md,
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 1,
    borderTopLeftRadius: theme.spacing.radiusLg,
    borderTopRightRadius: theme.spacing.radiusLg,
    overflow: 'hidden',
    backgroundColor: theme.colors.background.tertiary,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholderContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteBadge: {
    position: 'absolute',
    top: theme.spacing.sm,
    right: theme.spacing.sm,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: theme.spacing.radiusFull,
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoContainer: {
    padding: theme.spacing.md,
  },
  brand: {
    ...theme.typography.caption,
    color: theme.colors.text.tertiary,
    textTransform: 'uppercase',
    marginBottom: theme.spacing.xs,
  },
  name: {
    ...theme.typography.body,
    color: theme.colors.text.primary,
    fontWeight: '600',
    marginBottom: theme.spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  colorDots: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  colorDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: theme.spacing.xs,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  moreColors: {
    ...theme.typography.small,
    color: theme.colors.text.tertiary,
    marginLeft: theme.spacing.xs,
  },
  sizeBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    backgroundColor: theme.colors.glass,
    borderRadius: theme.spacing.radiusSm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  sizeText: {
    ...theme.typography.small,
    color: theme.colors.text.secondary,
    fontWeight: '600',
  },
});

export default ClothingCard;
