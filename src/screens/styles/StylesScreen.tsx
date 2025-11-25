import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { theme } from '../../theme';
import { Card } from '../../components/common';
import Icon from '../../components/common/Icon';
import { ICON_NAMES } from '../../constants/icons';

const StylesScreen = () => {
  const styles_data = [
    {
      id: 'casual',
      name: 'Casual',
      icon: ICON_NAMES.STYLE_CASUAL,
      description: 'Everyday comfort: tees, jeans, sneakers',
      color: theme.colors.accent.primary,
    },
    {
      id: 'streetwear',
      name: 'Streetwear',
      icon: ICON_NAMES.STYLE_STREETWEAR,
      description: 'Urban style: hoodies, joggers, high-tops',
      color: theme.colors.accent.error,
    },
    {
      id: 'athleisure',
      name: 'Athleisure',
      icon: ICON_NAMES.STYLE_ATHLEISURE,
      description: 'Athletic wear: tech fabrics, trainers',
      color: theme.colors.accent.success,
    },
    {
      id: 'smart-casual',
      name: 'Smart Casual',
      icon: ICON_NAMES.STYLE_SMART_CASUAL,
      description: 'Elevated basics: chinos, button-ups',
      color: theme.colors.accent.secondary,
    },
    {
      id: 'skate',
      name: 'Skate',
      icon: ICON_NAMES.STYLE_SKATE,
      description: 'Skate culture: graphic tees, loose fits',
      color: theme.colors.accent.warning,
    },
    {
      id: 'minimal',
      name: 'Minimal',
      icon: ICON_NAMES.STYLE_MINIMAL,
      description: 'Clean & simple: monochrome basics',
      color: theme.colors.text.secondary,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Styles</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {styles_data.map((style) => (
          <Card key={style.id} onPress={() => {}} style={styles.styleCard}>
            <View style={styles.cardContent}>
              <View style={styles.iconContainer}>
                <Icon name={style.icon} size="md" color={theme.colors.accent.primary} />
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.styleName}>{style.name}</Text>
                <Text style={styles.styleDescription}>{style.description}</Text>
              </View>
              <Icon name={ICON_NAMES.CHEVRON_FORWARD} size="lg" color={theme.colors.text.tertiary} />
            </View>
          </Card>
        ))}
        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  header: {
    paddingHorizontal: theme.spacing.screenPadding,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  title: {
    ...theme.typography.title1,
    color: theme.colors.text.primary,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.screenPadding,
  },
  styleCard: {
    marginBottom: theme.spacing.md,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: theme.spacing.radiusMd,
    backgroundColor: theme.colors.background.tertiary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  textContainer: {
    flex: 1,
  },
  styleName: {
    ...theme.typography.headline,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  styleDescription: {
    ...theme.typography.caption,
    color: theme.colors.text.secondary,
  },
});

export default StylesScreen;
