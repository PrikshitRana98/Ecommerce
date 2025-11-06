import React, {useCallback} from 'react';
import {View, TouchableOpacity} from 'react-native';
import {AppText} from '../../components';
import {useAppSelector, useAppDispatch} from '../../redux/hooks';
import {setLanguage} from '../../redux/slices/appSlice';
import type {Language} from '../../redux/slices/appSlice';
import {styles} from './styles';

interface SettingsProps {
  onLanguageSelect?: (language: Language) => void;
}

export const Settings: React.FC<SettingsProps> = ({onLanguageSelect}) => {
  const dispatch = useAppDispatch();
  const currentLanguage = useAppSelector((state) => state.app.language);

  const languages: {code: Language; name: string}[] = [
    {code: 'en', name: 'English'},
    {code: 'ar', name: 'Arabic'},
  ];

  const handleLanguageSelect = useCallback(
    (language: Language) => {
      dispatch(setLanguage(language));
      if (onLanguageSelect) {
        onLanguageSelect(language);
      }
    },
    [dispatch, onLanguageSelect],
  );

  return (
    <View style={styles.container}>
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
            onPress={() => handleLanguageSelect(lang.code)}
            activeOpacity={0.7}>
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
  );
};

