import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../navigation/types';
import { Button } from '../../components/common';
import Icon from '../../components/common/Icon';
import { OutfitStyle } from '../../types';

type StyleSelectionScreenProps = {
  navigation: NativeStackNavigationProp<OnboardingStackParamList, 'StyleSelection'>;
};

interface StyleOption {
  id: OutfitStyle;
  name: string;
  icon: string;
  description: string;
}

// Only 6 style options - keep it simple
const styles_data: StyleOption[] = [
  {
    id: 'casual',
    name: 'Casual',
    icon: 'shirt-outline',
    description: 'Everyday comfort: tees, jeans, sneakers',
  },
  {
    id: 'streetwear',
    name: 'Streetwear',
    icon: 'flame-outline',
    description: 'Urban style: hoodies, joggers, high-tops',
  },
  {
    id: 'athleisure',
    name: 'Athleisure',
    icon: 'flash-outline',
    description: 'Athletic wear: tech fabrics, trainers',
  },
  {
    id: 'smart-casual',
    name: 'Smart Casual',
    icon: 'briefcase-outline',
    description: 'Elevated basics: chinos, button-ups',
  },
  {
    id: 'skate',
    name: 'Skate',
    icon: 'bicycle-outline',
    description: 'Skate culture: graphic tees, loose fits',
  },
  {
    id: 'minimal',
    name: 'Minimal',
    icon: 'square-outline',
    description: 'Clean & simple: monochrome basics',
  },
];

const StyleSelectionScreen: React.FC<StyleSelectionScreenProps> = ({ navigation }) => {
  const [selectedStyles, setSelectedStyles] = useState<OutfitStyle[]>([]);

  const toggleStyle = (styleId: OutfitStyle) => {
    if (selectedStyles.includes(styleId)) {
      setSelectedStyles(selectedStyles.filter((s) => s !== styleId));
    } else {
      // Limit to 3 selections
      if (selectedStyles.length < 3) {
        setSelectedStyles([...selectedStyles, styleId]);
      }
    }
  };

  const handleContinue = () => {
    navigation.navigate('SignUp');
  };

  const canContinue = selectedStyles.length >= 1;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="chevron-back" size={28} color="#000000" />
        </TouchableOpacity>
        <View style={styles.progressContainer}>
          <View style={styles.progressDot} />
          <View style={[styles.progressDot, styles.progressDotActive]} />
          <View style={styles.progressDot} />
        </View>
        <View style={{ width: 32 }} />
      </View>

      {/* Content */}
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>What's your style?</Text>
        <Text style={styles.subtitle}>
          Pick 1-3 styles that match your personality
        </Text>

        <View style={styles.stylesGrid}>
          {styles_data.map((style) => {
            const isSelected = selectedStyles.includes(style.id);

            return (
              <TouchableOpacity
                key={style.id}
                onPress={() => toggleStyle(style.id)}
                activeOpacity={0.7}
                style={[
                  styles.styleCard,
                  isSelected && styles.styleCardSelected,
                ]}
              >
                <View style={[styles.iconContainer, isSelected && styles.iconContainerSelected]}>
                  <Icon
                    name={style.icon}
                    size={28}
                    color={isSelected ? '#FFFFFF' : '#007AFF'}
                  />
                </View>
                <View style={styles.styleInfo}>
                  <Text style={styles.styleName}>{style.name}</Text>
                  <Text style={styles.styleDescription}>{style.description}</Text>
                </View>
                {isSelected && (
                  <View style={styles.checkmark}>
                    <Icon name="checkmark" size={18} color="#FFFFFF" />
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={styles.bottomContainer}>
        <Text style={styles.selectedCount}>
          {selectedStyles.length} of 3 selected
        </Text>
        <Button
          title="Continue"
          onPress={handleContinue}
          variant="primary"
          size="large"
          fullWidth
          disabled={!canContinue}
        />
      </View>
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
  },
  progressContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E5E5EA',
  },
  progressDotActive: {
    backgroundColor: '#007AFF',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 17,
    color: '#6B6B7B',
    marginBottom: 24,
  },
  stylesGrid: {
    gap: 12,
  },
  styleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#F5F5F7',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  styleCardSelected: {
    backgroundColor: '#E8F1FF',
    borderColor: '#007AFF',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconContainerSelected: {
    backgroundColor: '#007AFF',
  },
  styleInfo: {
    flex: 1,
  },
  styleName: {
    fontSize: 17,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
  },
  styleDescription: {
    fontSize: 14,
    color: '#6B6B7B',
  },
  checkmark: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomContainer: {
    padding: 16,
    paddingBottom: 24,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
  selectedCount: {
    fontSize: 13,
    color: '#8E8E93',
    textAlign: 'center',
    marginBottom: 12,
  },
});

export default StyleSelectionScreen;
