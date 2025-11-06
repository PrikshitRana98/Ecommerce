// Splash Screen

import React, {useEffect} from 'react';
import {Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {SCREEN_NAMES} from '../../constants';
import {RootStackParamList} from '../../navigation/AppNavigator';
import {styles} from './styles';

type SplashScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Splash'
>;

const SplashScreen = () => {
  const navigation = useNavigation<SplashScreenNavigationProp>();

  useEffect(() => {
    // Navigate to Home screen after 2 seconds
    const timer = setTimeout(() => {
      navigation.replace(SCREEN_NAMES.HOME);
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>E-commerce</Text>
    </View>
  );
};

export default SplashScreen;

