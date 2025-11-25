import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Dimensions,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../../theme';
import Icon from '../../components/common/Icon';
import { ICON_NAMES } from '../../constants/icons';
import { WardrobeStackParamList } from '../../navigation/types';

type CameraScreenNavigationProp = NativeStackNavigationProp<
  WardrobeStackParamList,
  'Camera'
>;

type CameraScreenProps = {
  navigation: CameraScreenNavigationProp;
};

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Guide frame dimensions (portrait orientation)
const GUIDE_WIDTH = SCREEN_WIDTH * 0.75;
const GUIDE_HEIGHT = GUIDE_WIDTH * 1.3; // Taller rectangle for clothing

const CameraScreen: React.FC<CameraScreenProps> = ({ navigation }) => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [flashEnabled, setFlashEnabled] = useState(false);

  useEffect(() => {
    requestCameraPermission();
  }, []);

  const requestCameraPermission = async () => {
    try {
      // TODO: Request camera permission using react-native-permissions
      // For now, simulate permission granted
      setHasPermission(true);
    } catch (error) {
      console.error('Camera permission error:', error);
      setHasPermission(false);
    }
  };

  const handleCapture = async () => {
    setIsProcessing(true);

    try {
      // TODO: Capture photo using react-native-vision-camera
      // Simulate capture and processing
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const mockImageUri = 'file:///mock/captured-image.jpg';
      const mockAnalysis = {
        category: 'top',
        colors: ['#000000', '#FFFFFF'],
        confidence: 0.95,
      };

      // Navigate to product match screen
      navigation.navigate('ProductMatch', {
        imageUri: mockImageUri,
        analysis: mockAnalysis,
      });
    } catch (error: any) {
      Alert.alert('Capture Failed', error.message || 'Could not capture photo', [
        { text: 'OK' },
      ]);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClose = () => {
    navigation.goBack();
  };

  const toggleFlash = () => {
    setFlashEnabled(!flashEnabled);
  };

  if (hasPermission === null) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.accent.primary} />
        <Text style={styles.loadingText}>Requesting camera permission...</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Icon name={ICON_NAMES.CAMERA} size="xxl" color={theme.colors.text.tertiary} style={{ marginBottom: theme.spacing.xl }} />
          <Text style={styles.errorTitle}>Camera Access Required</Text>
          <Text style={styles.errorMessage}>
            Haven needs camera access to scan your clothing items. Please enable
            camera permissions in Settings.
          </Text>
          <TouchableOpacity
            style={styles.settingsButton}
            onPress={() => {
              // TODO: Open app settings
              Alert.alert('Open Settings', 'Navigate to Settings > Haven > Camera');
            }}
          >
            <Text style={styles.settingsButtonText}>Open Settings</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.backButton} onPress={handleClose}>
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.container}>
      {/* Camera Preview - Placeholder for react-native-vision-camera */}
      <View style={styles.cameraPreview}>
        <View style={styles.placeholderCamera}>
          <Text style={styles.placeholderText}>Camera Preview</Text>
          <Text style={styles.placeholderSubtext}>
            (react-native-vision-camera will render here)
          </Text>
        </View>
      </View>

      {/* Overlay Container */}
      <View style={styles.overlay}>
        {/* Top Bar */}
        <SafeAreaView style={styles.topBar} edges={['top']}>
          <TouchableOpacity onPress={handleClose} style={styles.iconButton}>
            <Icon name={ICON_NAMES.CLOSE} size="md" color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.title}>Scan Clothing</Text>
          <TouchableOpacity onPress={toggleFlash} style={styles.iconButton}>
            <Icon
              name={flashEnabled ? ICON_NAMES.FLASH : ICON_NAMES.FLASH_OFF}
              size="md"
              color="#FFFFFF"
            />
          </TouchableOpacity>
        </SafeAreaView>

        {/* Center Guide Frame */}
        <View style={styles.centerContainer}>
          <View style={styles.guideFrame}>
            {/* Corner Indicators */}
            <View style={[styles.corner, styles.cornerTopLeft]} />
            <View style={[styles.corner, styles.cornerTopRight]} />
            <View style={[styles.corner, styles.cornerBottomLeft]} />
            <View style={[styles.corner, styles.cornerBottomRight]} />

            {/* Center Dot */}
            <View style={styles.centerDot} />
          </View>

          {/* Instructions */}
          <Text style={styles.instructions}>
            Center the clothing item in the frame
          </Text>
        </View>

        {/* Bottom Bar */}
        <SafeAreaView style={styles.bottomBar} edges={['bottom']}>
          {/* Tips */}
          <View style={styles.tipsContainer}>
            <Icon name={ICON_NAMES.BULB} size="sm" color="#FFFFFF" style={{ marginRight: theme.spacing.sm }} />
            <Text style={styles.tipText}>
              Good lighting and a plain background work best
            </Text>
          </View>

          {/* Capture Button */}
          <View style={styles.captureContainer}>
            <TouchableOpacity
              style={styles.captureButton}
              onPress={handleCapture}
              disabled={isProcessing}
              activeOpacity={0.8}
            >
              {isProcessing ? (
                <ActivityIndicator size="large" color={theme.colors.text.primary} />
              ) : (
                <View style={styles.captureButtonInner} />
              )}
            </TouchableOpacity>
          </View>

          {/* Manual Add Option */}
          <TouchableOpacity
            style={styles.manualButton}
            onPress={() => navigation.navigate('AddItem')}
          >
            <Text style={styles.manualButtonText}>Add Manually Instead</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </View>

      {/* Processing Overlay */}
      {isProcessing && (
        <View style={styles.processingOverlay}>
          <ActivityIndicator size="large" color={theme.colors.accent.primary} />
          <Text style={styles.processingText}>Analyzing...</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background.primary,
  },
  loadingText: {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
    marginTop: theme.spacing.md,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.screenPadding,
  },
  errorTitle: {
    ...theme.typography.title1,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
  },
  errorMessage: {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    marginBottom: theme.spacing.xxl,
    lineHeight: 22,
  },
  settingsButton: {
    backgroundColor: theme.colors.accent.primary,
    paddingHorizontal: theme.spacing.xl,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.spacing.radiusMd,
    marginBottom: theme.spacing.md,
  },
  settingsButtonText: {
    ...theme.typography.headline,
    color: theme.colors.text.primary,
  },
  backButton: {
    paddingVertical: theme.spacing.md,
  },
  backButtonText: {
    ...theme.typography.body,
    color: theme.colors.text.tertiary,
  },
  cameraPreview: {
    ...StyleSheet.absoluteFillObject,
  },
  placeholderCamera: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
  },
  placeholderText: {
    ...theme.typography.headline,
    color: '#666666',
    marginBottom: theme.spacing.xs,
  },
  placeholderSubtext: {
    ...theme.typography.caption,
    color: '#444444',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.screenPadding,
    paddingBottom: theme.spacing.md,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    ...theme.typography.headline,
    color: '#FFFFFF',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  guideFrame: {
    width: GUIDE_WIDTH,
    height: GUIDE_HEIGHT,
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: theme.colors.accent.primary,
  },
  cornerTopLeft: {
    top: 0,
    left: 0,
    borderTopWidth: 3,
    borderLeftWidth: 3,
  },
  cornerTopRight: {
    top: 0,
    right: 0,
    borderTopWidth: 3,
    borderRightWidth: 3,
  },
  cornerBottomLeft: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 3,
    borderLeftWidth: 3,
  },
  cornerBottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 3,
    borderRightWidth: 3,
  },
  centerDot: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.accent.primary,
    transform: [{ translateX: -4 }, { translateY: -4 }],
  },
  instructions: {
    ...theme.typography.body,
    color: '#FFFFFF',
    marginTop: theme.spacing.xl,
    textAlign: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.spacing.radiusMd,
  },
  bottomBar: {
    paddingHorizontal: theme.spacing.screenPadding,
    paddingBottom: theme.spacing.lg,
  },
  tipsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: theme.spacing.md,
    borderRadius: theme.spacing.radiusMd,
    marginBottom: theme.spacing.xl,
  },
  tipText: {
    ...theme.typography.caption,
    color: '#FFFFFF',
  },
  captureContainer: {
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: theme.colors.accent.primary,
  },
  captureButtonInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: theme.colors.accent.primary,
  },
  manualButton: {
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
  },
  manualButtonText: {
    ...theme.typography.body,
    color: '#FFFFFF',
    textDecorationLine: 'underline',
  },
  processingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  processingText: {
    ...theme.typography.headline,
    color: '#FFFFFF',
    marginTop: theme.spacing.md,
  },
});

export default CameraScreen;
