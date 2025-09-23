// Ensure this is an augmentation, not a replacement
import 'react-native';

// Allow nativewind className on core RN components
declare module 'react-native' {
  interface ViewProps { className?: string }
  interface TextProps { className?: string }
  interface ScrollViewProps { className?: string }
  interface TouchableOpacityProps { className?: string }
}

// Minimal shim for MaterialCommunityIcons if @types are unavailable
declare module 'react-native-vector-icons/MaterialCommunityIcons' {
  import * as React from 'react';
  import { TextProps } from 'react-native';
  export interface IconProps extends TextProps {
    name: string;
    size?: number;
    color?: string;
  }
  export default class Icon extends React.Component<IconProps> {}
}


