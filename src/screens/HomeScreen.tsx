// Home Screen

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useAppSelector } from '../redux/hooks';

const HomeScreen = () => {
  const message = useAppSelector((state) => state.app.message);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
  },
});

export default HomeScreen;

