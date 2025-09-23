import React from 'react';
import { View, ViewStyle } from 'react-native';
import { Trip } from '../types';

interface OpenStreetMapViewProps {
  trip: Trip;
  style?: ViewStyle;
}

const OpenStreetMapView: React.FC<OpenStreetMapViewProps> = ({ style }) => {
  // Stub component; integrate react-native-maps or a WebView with OSM if needed
  return <View style={[{ backgroundColor: '#e5e7eb' }, style]} />;
};

export default OpenStreetMapView;


