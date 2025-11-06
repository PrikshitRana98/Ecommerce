import React, {useCallback} from 'react';
import AppModal from '../../components/AppModal';
import {Settings} from './settings';
import type {Language} from '../../redux/slices/appSlice';

interface SettingsModalProps {
  visible: boolean;
  onClose: () => void;
  // onLanguageSelect?: (language: Language) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  visible,
  onClose,
  
}) => {
  const handleLanguageSelect = useCallback(
    (language: Language) => {
      
      onClose();
    },
    [onClose ],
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
      <Settings visible={visible} onClose={onClose} />
    </AppModal>
  );
};

