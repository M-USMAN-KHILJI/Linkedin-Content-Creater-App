import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { CheckCircle2, Info, XCircle } from 'lucide-react-native';
import { COLORS, FONT_FAMILY, hp, wp } from '../../constants/Display';

const TYPE_CONFIG = {
  success: {
    accent: COLORS.success,
    iconBg: COLORS.successLight,
    Icon: CheckCircle2,
  },
  error: {
    accent: COLORS.error,
    iconBg: COLORS.errorLight,
    Icon: XCircle,
  },
  info: {
    accent: COLORS.primary,
    iconBg: COLORS.primaryLight,
    Icon: Info,
  },
};

export default function Toast({ visible, message, type = 'info', onHide }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(-24)).current;

  useEffect(() => {
    if (!visible) return;
    Animated.parallel([
      Animated.spring(opacity, {
        toValue: 1,
        useNativeDriver: true,
        speed: 18,
        bounciness: 6,
      }),
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
        speed: 18,
        bounciness: 6,
      }),
    ]).start();

    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: -24,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start(() => {
        if (onHide) onHide();
      });
    }, 3500);

    return () => clearTimeout(timer);
  }, [visible, message, opacity, translateY, onHide]);

  if (!visible || !message) return null;

  const { accent, iconBg, Icon } = TYPE_CONFIG[type] || TYPE_CONFIG.info;

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.container,
        {
          opacity,
          transform: [{ translateY }],
          borderLeftColor: accent,
        },
      ]}
    >
      <View style={[styles.iconWrap, { backgroundColor: iconBg }]}>
        <Icon size={wp(5)} color={accent} strokeWidth={2.4} />
      </View>
      <Text style={styles.text} numberOfLines={3}>
        {message}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: hp(6.5),
    left: wp(4),
    right: wp(4),
    zIndex: 9999,
    elevation: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderLeftWidth: 4,
    paddingVertical: 12,
    paddingHorizontal: 14,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.16,
    shadowRadius: 20,
  },
  iconWrap: {
    width: wp(9),
    height: wp(9),
    borderRadius: wp(4.5),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  text: {
    flex: 1,
    fontSize: 13.5,
    lineHeight: 19,
    fontFamily: FONT_FAMILY.medium || FONT_FAMILY.regular,
    color: COLORS.textPrimary,
  },
});
