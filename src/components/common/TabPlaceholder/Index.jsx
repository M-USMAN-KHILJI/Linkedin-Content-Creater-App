import React from 'react';
import { StatusBar, View } from 'react-native';
import AppText from '../AppText/Index';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '../../CustomButton/Index';
import { COLORS } from '../../../constants/Display';
import styles from './Style';

const TabPlaceholder = ({
  icon,
  title,
  subtitle,
  actionTitle,
  onActionPress,
}) => {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <View style={styles.container}>
        <View style={styles.iconCircle}>{icon}</View>
        <AppText style={styles.title}>{title}</AppText>
        <AppText style={styles.subtitle}>{subtitle}</AppText>
        {actionTitle && onActionPress ? (
          <CustomButton
            title={actionTitle}
            onPress={onActionPress}
            style={styles.button}
          />
        ) : null}
      </View>
    </SafeAreaView>
  );
};

export default TabPlaceholder;
