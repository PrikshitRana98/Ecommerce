import React, {useCallback} from 'react';
import AppModal from '../../components/AppModal';
import {Settings} from './settings';
import type {Language} from '../../redux/slices/appSlice';

interface SettingsModalProps {
  visible: boolean;
  onClose: () => void;
  onLanguageSelect?: (language: Language) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  visible,
  onClose,
  onLanguageSelect,
}) => {
  const handleLanguageSelect = useCallback(
    (language: Language) => {
      if (onLanguageSelect) {
        onLanguageSelect(language);
      }
      onClose();
    },
    [onClose, onLanguageSelect],
  );

  return (
    <AppModal
      visible={visible}
      onClose={onClose}
      title="Settings"
      animationType="fade"
      size="medium"
      position="center"
      showCloseButton={true}
      closeOnBackdropPress={true}
      closeOnBackPress={true}>
      <Settings onLanguageSelect={handleLanguageSelect} />
    </AppModal>
  );
};

