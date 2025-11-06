import React, {useCallback, useMemo} from 'react';
import {
  Modal,
  View,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Platform,
  Animated,
  Dimensions,
  ViewStyle,
  StyleProp,
} from 'react-native';
import {COLORS, SPACING} from '../constants';
import {AppText} from './AppText';

const {height: SCREEN_HEIGHT} = Dimensions.get('window');

export type ModalAnimationType = 'fade' | 'slide' | 'none';
export type ModalSize = 'small' | 'medium' | 'large' | 'fullscreen' | 'auto';
export type ModalPosition = 'center' | 'bottom' | 'top';

export interface AppModalProps {
  /** Whether the modal is visible */
  visible: boolean;
  /** Callback when modal should close */
  onClose: () => void;
  /** Children to render inside the modal */
  children: React.ReactNode;
  /** Animation type */
  animationType?: ModalAnimationType;
  /** Modal size */
  size?: ModalSize;
  /** Modal position */
  position?: ModalPosition;
  /** Whether to show close button */
  showCloseButton?: boolean;
  /** Whether to close on backdrop press */
  closeOnBackdropPress?: boolean;
  /** Whether to close on back button press (Android) */
  closeOnBackPress?: boolean;
  /** Custom backdrop color */
  backdropColor?: string;
  /** Backdrop opacity (0-1) */
  backdropOpacity?: number;
  /** Custom container style */
  containerStyle?: StyleProp<ViewStyle>;
  /** Custom content style */
  contentStyle?: StyleProp<ViewStyle>;
  /** Modal title */
  title?: string;
  /** Whether to handle keyboard */
  keyboardAvoiding?: boolean;
  /** Custom width */
  width?: number | string;
  /** Custom max width */
  maxWidth?: number;
  /** Custom max height */
  maxHeight?: number;
  /** Whether modal is transparent */
  transparent?: boolean;
}

const AppModal: React.FC<AppModalProps> = ({
  visible,
  onClose,
  children,
  animationType = 'fade',
  size = 'medium',
  position = 'center',
  showCloseButton = true,
  closeOnBackdropPress = true,
  closeOnBackPress = true,
  backdropColor = COLORS.overlay,
  backdropOpacity = 0.5,
  containerStyle,
  contentStyle,
  title,
  keyboardAvoiding = true,
  width,
  maxWidth,
  maxHeight,
  transparent = true,
}) => {
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const slideAnim = React.useRef(
    new Animated.Value(
      position === 'bottom'
        ? SCREEN_HEIGHT
        : position === 'top'
          ? -SCREEN_HEIGHT
          : 0,
    ),
  ).current;

  React.useEffect(() => {
    if (visible) {
      if (animationType === 'fade') {
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }).start();
      } else if (animationType === 'slide') {
        Animated.spring(slideAnim, {
          toValue: 0,
          tension: 65,
          friction: 11,
          useNativeDriver: true,
        }).start();
      }
    } else {
      if (animationType === 'fade') {
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }).start();
      } else if (animationType === 'slide') {
        Animated.timing(slideAnim, {
          toValue:
            position === 'bottom'
              ? SCREEN_HEIGHT
              : position === 'top'
                ? -SCREEN_HEIGHT
                : 0,
          duration: 250,
          useNativeDriver: true,
        }).start();
      }
    }
  }, [visible, animationType, position, fadeAnim, slideAnim]);

  const handleBackdropPress = useCallback(() => {
    if (closeOnBackdropPress) {
      onClose();
    }
  }, [closeOnBackdropPress, onClose]);

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  const modalSizeStyles = useMemo(() => {
    const sizeMap = {
      small: {width: '70%', maxWidth: 300},
      medium: {width: '85%', maxWidth: 400},
      large: {width: '95%', maxWidth: 600},
      fullscreen: {width: '100%', height: '100%'},
      auto: {width: width || 'auto'},
    };
    return sizeMap[size];
  }, [size, width]);

  const modalPositionStyles = useMemo((): ViewStyle => {
    const positionMap: Record<ModalPosition, ViewStyle> = {
      center: {justifyContent: 'center', alignItems: 'center'},
      bottom: {justifyContent: 'flex-end', alignItems: 'center'},
      top: {justifyContent: 'flex-start', alignItems: 'center'},
    };
    return positionMap[position];
  }, [position]);

  const backdropStyle = useMemo(
    () => [
      styles.overlay,
      {
        backgroundColor: backdropColor,
        opacity: backdropOpacity,
      },
    ],
    [backdropColor, backdropOpacity],
  );

  const contentContainerStyle = useMemo(
    (): StyleProp<ViewStyle> => [
      styles.modalContainer,
      modalSizeStyles,
      position === 'bottom' && styles.bottomModal,
      position === 'top' && styles.topModal,
      maxWidth && {maxWidth},
      maxHeight && {maxHeight},
      contentStyle,
    ].filter(Boolean) as StyleProp<ViewStyle>,
    [modalSizeStyles, position, maxWidth, maxHeight, contentStyle],
  );

  const renderContent = useCallback(() => (
    <View style={contentContainerStyle}>
      {(title || showCloseButton) && (
        <View style={styles.header}>
          {title && (
            <View style={styles.titleContainer}>
              <AppText size="lg" weight="bold" color="text">
                {title}
              </AppText>
            </View>
          )}
          {showCloseButton && (
            <TouchableOpacity
              onPress={handleClose}
              style={styles.closeButton}
              hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
              activeOpacity={0.7}>
              <AppText size="xl" color="text">
                ✕
              </AppText>
            </TouchableOpacity>
          )}
        </View>
      )}
      <View style={styles.content}>{children}</View>
    </View>
  ), [contentContainerStyle, title, showCloseButton, handleClose, children]);

  const renderAnimatedContent = useCallback(() => {
    if (animationType === 'fade') {
      return (
        <Animated.View
          style={[
            styles.animatedContainer,
            {
              opacity: fadeAnim,
            },
          ]}>
          {renderContent()}
        </Animated.View>
      );
    }

    if (animationType === 'slide') {
      const translateY = slideAnim;

      return (
        <Animated.View
          style={[
            styles.animatedContainer,
            {
              transform: [{translateY}],
            },
          ]}>
          {renderContent()}
        </Animated.View>
      );
    }

    return renderContent();
  }, [animationType, fadeAnim, slideAnim, renderContent]);

  return (
    <Modal
      visible={visible}
      transparent={transparent}
      animationType={animationType === 'none' ? 'none' : 'fade'}
      onRequestClose={closeOnBackPress ? handleClose : undefined}
      statusBarTranslucent={true}>
      <TouchableWithoutFeedback onPress={handleBackdropPress}>
        <View style={[styles.overlayContainer, modalPositionStyles]}>
          <View style={backdropStyle} />
          <TouchableWithoutFeedback onPress={(e) => e.stopPropagation()}>
            <View style={styles.modalWrapper}>
              {keyboardAvoiding ? (
                <KeyboardAvoidingView
                  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                  style={styles.keyboardView}>
                  {renderAnimatedContent()}
                </KeyboardAvoidingView>
              ) : (
                renderAnimatedContent()
              )}
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlayContainer: {
    flex: 1,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  modalWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  keyboardView: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  animatedContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalContainer: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.lg,
    shadowColor: COLORS.shadowDark,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    maxHeight: '90%',
  },
  bottomModal: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    marginTop: 'auto',
  },
  topModal: {
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: 'auto',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  titleContainer: {
    flex: 1,
  },
  closeButton: {
    padding: SPACING.xs,
    marginLeft: SPACING.sm,
  },
  content: {
    flex: 1,
  },
});

export default React.memo(AppModal);

