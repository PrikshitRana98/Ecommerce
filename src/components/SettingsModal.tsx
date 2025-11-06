import React from 'react';
import {
  Modal,
  View,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from 'react-native';
import {COLORS, SPACING, FONT_SIZES} from '../constants';
import {AppText, } from './AppText';
import {useAppSelector, useAppDispatch} from '../redux/hooks';
import {setLanguage} from '../redux/slices/appSlice';
import type {Language} from '../redux/slices/appSlice';

interface SettingsModalProps {
  visible: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  visible,
  onClose,
}) => {
  const dispatch = useAppDispatch();
  const currentLanguage = useAppSelector((state) => state.app.language);

  const languages: {code: Language; name: string}[] = [
    {code: 'en', name: 'English'},
    {code: 'ar', name: 'Arabic'},
  ];

  const handleLanguageSelect = (language: Language) => {
    dispatch(setLanguage(language));
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback onPress={(e) => e.stopPropagation()}>
            <View style={styles.modalContainer}>
              <AppText size="lg" weight="600" marginBottom="md">
                Settings
              </AppText>

              <View style={styles.section}>
                <AppText size="md" weight="600" marginBottom="sm" color="text">
                  Language
                </AppText>
                {languages.map((lang) => (
                  <TouchableOpacity
                    key={lang.code}
                    style={[
                      styles.languageOption,
                      currentLanguage === lang.code && styles.selectedOption,
                    ]}
                    onPress={() => handleLanguageSelect(lang.code)}>
                    <AppText
                      size="md"
                      color={currentLanguage === lang.code ? 'primary' : 'text'}>
                      {lang.name}
                    </AppText>
                    {currentLanguage === lang.code && (
                      <View style={styles.checkmark}>
                        <AppText size="sm" color="primary" weight="bold">
                          ✓
                        </AppText>
                      </View>
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.lg,
    width: '85%',
    maxWidth: 400,
    shadowColor: COLORS.shadowDark,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  section: {
    marginTop: SPACING.md,
  },
  languageOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderRadius: 8,
    marginBottom: SPACING.xs,
    backgroundColor: COLORS.background,
  },
  selectedOption: {
    backgroundColor: COLORS.inputBackground,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  checkmark: {
    marginLeft: SPACING.sm,
  },
});

