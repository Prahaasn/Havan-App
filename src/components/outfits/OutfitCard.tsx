import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { theme } from '../../theme';
import Card from '../common/Card';
import Icon from '../common/Icon';
import { ICON_NAMES } from '../../constants/icons';
import { Outfit } from '../../types';

interface OutfitCardProps {
  outfit: Outfit;
  onPress: () => void;
  onFavoritePress?: () => void;
  onSchedulePress?: () => void;
}

const OutfitCard: React.FC<OutfitCardProps> = ({
  outfit,
  onPress,
  onFavoritePress,
  onSchedulePress,
}) => {
  const displayItems = outfit.items.slice(0, 3);

  const getCategoryIcon = (category?: string) => {
    const icons: Record<string, string> = {
      top: ICON_NAMES.SHIRT,
      bottom: ICON_NAMES.PANTS,
      shoes: ICON_NAMES.SHOES,
      outerwear: ICON_NAMES.JACKET,
    };
    return icons[category || 'top'] || ICON_NAMES.SHIRT;
  };

  const getStyleLabel = (style: string): string => {
    const labels: Record<string, string> = {
      casual: 'Casual',
      streetwear: 'Streetwear',
      athleisure: 'Athleisure',
      'smart-casual': 'Smart Casual',
      skate: 'Skate',
      minimal: 'Minimal',
    };
    return labels[style] || style;
  };

  const getOccasionLabel = (occasion: string): string => {
    const labels: Record<string, string> = {
      school: 'School',
      weekend: 'Weekend',
      date: 'Date',
      sports: 'Sports',
      hangout: 'Hangout',
      formal: 'Formal',
      other: 'Other',
    };
    return labels[occasion] || occasion;
  };

  return (
    <Card onPress={onPress} padding={theme.spacing.md} style={styles.card}>
      <View style={styles.itemsContainer}>
        {displayItems.map((outfitItem, index) => (
          <View key={index} style={styles.itemThumbnail}>
            {outfitItem.item?.imageUrl || outfitItem.item?.localImageUri ? (
              <Image
                source={{
                  uri: outfitItem.item.imageUrl || outfitItem.item.localImageUri,
                }}
                style={styles.thumbnail}
                resizeMode="cover"
              />
            ) : (
              <View style={styles.placeholderThumbnail}>
                <Icon
                  name={getCategoryIcon(outfitItem.item?.category)}
                  size="lg"
                  color={theme.colors.text.tertiary}
                />
              </View>
            )}
          </View>
        ))}
      </View>

      <View style={styles.infoContainer}>
        <View style={styles.header}>
          <View>
            <Text style={styles.styleName}>{getStyleLabel(outfit.style)}</Text>
            <View style={styles.occasionRow}>
              <Text style={styles.occasion}>
                {getOccasionLabel(outfit.occasion)}
              </Text>
              {outfit.rating && (
                <View style={styles.ratingContainer}>
                  <Text style={styles.ratingDivider}> • </Text>
                  <Icon name={ICON_NAMES.STAR} size={14} color={theme.colors.accent.warning} />
                  <Text style={styles.rating}> {outfit.rating.toFixed(1)}</Text>
                </View>
              )}
            </View>
          </View>
        </View>

        <View style={styles.actions}>
          {onFavoritePress && (
            <TouchableOpacity onPress={onFavoritePress} style={styles.actionButton}>
              <Icon
                name={outfit.isFavorite ? ICON_NAMES.HEART : ICON_NAMES.HEART_OUTLINE}
                size="sm"
                color={outfit.isFavorite ? '#FF4458' : theme.colors.text.tertiary}
              />
            </TouchableOpacity>
          )}
          {onSchedulePress && (
            <TouchableOpacity onPress={onSchedulePress} style={styles.actionButton}>
              <Icon name={ICON_NAMES.CALENDAR} size="sm" color={theme.colors.text.tertiary} />
            </TouchableOpacity>
          )}
          <TouchableOpacity style={styles.actionButton}>
            <Icon name={ICON_NAMES.MORE} size="sm" color={theme.colors.text.tertiary} />
          </TouchableOpacity>
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: theme.spacing.md,
  },
  itemsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
  },
  itemThumbnail: {
    flex: 1,
    aspectRatio: 0.75,
    marginHorizontal: theme.spacing.xs,
    borderRadius: theme.spacing.radiusMd,
    overflow: 'hidden',
    backgroundColor: theme.colors.background.tertiary,
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  placeholderThumbnail: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  header: {
    flex: 1,
  },
  styleName: {
    ...theme.typography.headline,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  occasionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  occasion: {
    ...theme.typography.caption,
    color: theme.colors.text.secondary,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingDivider: {
    ...theme.typography.caption,
    color: theme.colors.text.secondary,
  },
  rating: {
    ...theme.typography.caption,
    color: theme.colors.accent.warning,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: theme.spacing.sm,
  },
});

export default OutfitCard;
