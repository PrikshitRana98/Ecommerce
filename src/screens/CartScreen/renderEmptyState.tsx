import React from 'react';
import {View} from 'react-native';
import {AppText} from '../../components';
import {styles} from './styles';

export const renderEmptyState = () => (
  <View style={styles.emptyContainer}>
    <AppText size="xl" weight="600" color="text" marginBottom="sm">
      Your cart is empty
    </AppText>
    <AppText size="md" color="textSecondary" align="center">
      Add items to your cart to see them here
    </AppText>
  </View>
);

