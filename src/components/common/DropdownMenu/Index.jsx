import React, { useState } from 'react';
import { View } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';

import { COLORS, SPACING, hp, wp } from '../../../constants/Display';
import styles from './Style';

const renderNothing = () => null;

/**
 * Action menu that opens below an icon button or avatar, built on
 * react-native-element-dropdown. Only `trigger` is visible while closed.
 * Each item needs a unique `id` and a `label` (read by screen readers).
 * The menu's right edge lines up with the screen padding, so it is meant for
 * triggers on the right side of the screen.
 */
const DropdownMenu = ({
  items,
  renderItem,
  onSelect,
  trigger,
  triggerStyle,
  menuWidth,
  header,
  accessibilityLabel,
}) => {
  const [, setSelectionCount] = useState(0);

  const handleChange = item => {
    // Re-rendering hands the library fresh data, which clears the selected row.
    setSelectionCount(count => count + 1);
    onSelect?.(item);
  };

  return (
    <Dropdown
      // Copies, because the library writes onto each item and store data is frozen.
      data={items.map(item => ({ ...item }))}
      labelField="label"
      valueField="id"
      value={null}
      onChange={handleChange}
      renderItem={renderItem}
      renderLeftIcon={() => <View style={triggerStyle}>{trigger}</View>}
      renderRightIcon={renderNothing}
      placeholder=""
      placeholderStyle={styles.hiddenLabel}
      selectedTextStyle={styles.hiddenLabel}
      dropdownPosition="bottom"
      mode="auto"
      maxHeight={hp(60)}
      flatListProps={{ ListHeaderComponent: header }}
      activeColor={COLORS.background}
      containerStyle={[
        styles.menu,
        { width: menuWidth, left: wp(100) - menuWidth - SPACING.md },
      ]}
      accessibilityLabel={accessibilityLabel}
    />
  );
};

export default DropdownMenu;
