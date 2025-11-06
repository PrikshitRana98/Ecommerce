import React from 'react';
import {View, TouchableOpacity} from 'react-native';
import {AppText, AppHeader} from '../../components';
import {styles} from './styles';

interface RenderHeaderProps {
  cartItemsCount: number;
  onBackPress: () => void;
}

export const renderHeader = ({cartItemsCount, onBackPress}: RenderHeaderProps) => (
  <View style={styles.header}>
    <AppHeader
      title="Cart"
      titleProps={{color: 'text'}}
      leftComponent={
        <TouchableOpacity
          onPress={onBackPress}
          activeOpacity={0.7}
          style={styles.backButton}>
          <AppText size="lg" color="text">
            Back
          </AppText>
        </TouchableOpacity>
      }
      rightComponent={
        cartItemsCount > 0 ? (
          <AppText size="sm" color="textSecondary">
            {cartItemsCount} {cartItemsCount === 1 ? 'item' : 'items'}
          </AppText>
        ) : undefined
      }
    />
  </View>
);

