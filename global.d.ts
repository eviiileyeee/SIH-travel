// Ensure module augmentations are visible project-wide
import 'react-native';

declare module 'react-native' {
  interface ViewProps { className?: string }
  interface TextProps { className?: string }
  interface ScrollViewProps { className?: string }
  interface TouchableOpacityProps { className?: string }
}

declare module 'react-native-vector-icons/MaterialCommunityIcons' {
  import * as React from 'react';
  import { TextProps } from 'react-native';
  export interface IconProps extends TextProps {
    name: string;
    size?: number;
    color?: string;
  }
  const Icon: (props: IconProps) => JSX.Element;
  export default Icon;
}


