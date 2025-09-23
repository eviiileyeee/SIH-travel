import React from 'react';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';

// Ensure the icon font is loaded on Android
// @ts-ignore
if (typeof MCIcon.loadFont === 'function') {
  // @ts-ignore
  MCIcon.loadFont();
}

export interface IconProps {
  name: string;
  size?: number;
  color?: string;
}

const Icon: React.FC<IconProps> = ({ name, size = 20, color }) => {
  return <MCIcon name={name} size={size} color={color} />;
};

export default Icon;


