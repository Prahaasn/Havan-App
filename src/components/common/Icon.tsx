import React from 'react';
import { ViewStyle } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ICON_SIZES, IconName, IconSize } from '../../constants/icons';
import { theme } from '../../theme';

interface IconProps {
  name: IconName | string;
  size?: IconSize;
  color?: string;
  style?: ViewStyle;
}

const Icon: React.FC<IconProps> = ({
  name,
  size = 'md',
  color = theme.colors.text.primary,
  style
}) => {
  const iconSize = typeof size === 'number' ? size : ICON_SIZES[size];

  return (
    <Ionicons
      name={name}
      size={iconSize}
      color={color}
      style={style}
    />
  );
};

export default Icon;
