import React from 'react';
import {View, TouchableOpacity} from 'react-native';
import {AppText, AppHeader} from '../../components';
import {styles} from './styles';

interface RenderHeaderProps {
  cartCount: number;
  onCartPress: () => void;
  onSettingsPress: () => void;
}

export const renderHeader = ({
  cartCount,
  onCartPress,
  onSettingsPress,
}: RenderHeaderProps) => (
  <View style={styles.header}>
    <AppHeader
      title="Home"
      titleProps={{level: 3}}
      rightComponent={
        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onCartPress}
            activeOpacity={0.7}>
            <View style={styles.cartIconContainer}>
              <AppText size="lg" color="text">
                🛒
              </AppText>
              {cartCount > 0 && (
                <View style={styles.badge}>
                  <AppText size="xs" color="lightText" weight="bold">
                    {cartCount > 99 ? '99+' : cartCount}
                  </AppText>
                </View>
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.iconButton}
            onPress={onSettingsPress}
            activeOpacity={0.7}>
            <AppText size="lg" color="text">
              ⚙️
            </AppText>
          </TouchableOpacity>
        </View>
      }
    />
  </View>
);

