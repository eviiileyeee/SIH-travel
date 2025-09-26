import React, { useMemo } from 'react';
import { ImageBackground, View, Text, StyleSheet, StatusBar } from 'react-native';
import { Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';



const StartScreen: React.FC = () => {
  const navigation = useNavigation();
  const imageUrl = ""

  const handleGetStarted = (): void => {
    // Navigate to Login screen
    // @ts-ignore - name exists in RootStack
    navigation.navigate('Login');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <ImageBackground
        source={require("../images/start.jpg")}
        style={styles.bg}
        resizeMode="cover"
        blurRadius={3}
      >
        <View style={styles.overlay} />
        <View style={styles.content}>
          <Text style={styles.headline}>Travel With Our{"\n"}Eco System</Text>
          <View style={styles.tagWrap}>
            <Text style={styles.tagTop}>TRAVEL</Text>
            <Text style={styles.tagBottom}>DEEPER</Text>
          </View>
          <Button
            mode="contained"
            onPress={handleGetStarted}
            contentStyle={styles.ctaContent}
            style={styles.cta}
            labelStyle={styles.ctaLabel}
            icon="arrow-right"
          >
            Get Started
          </Button>
        </View>
      </ImageBackground>
    </View>
  );
};

export default StartScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  bg: { flex: 1, justifyContent: 'flex-end' },
  overlay: { ...StyleSheet.absoluteFillObject as any, backgroundColor: 'rgba(0,0,0,0.35)' },
  content: { padding: 24 },
  headline: { color: '#fff', fontSize: 32, fontWeight: '800', lineHeight: 40, marginBottom: 24 },
  tagWrap: { marginBottom: 24 },
  tagTop: { color: '#D1FAE5', letterSpacing: 4, marginBottom: 2 },
  tagBottom: { color: '#ffffff', fontSize: 36, fontWeight: '900' },
  cta: { borderRadius: 999, alignSelf: 'flex-start', marginBottom: 24 },
  ctaContent: { height: 52, paddingHorizontal: 18 },
  ctaLabel: { fontSize: 16, fontWeight: '700' }
});


