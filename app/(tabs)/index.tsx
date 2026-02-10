import React from 'react';
import { StyleSheet, View } from 'react-native';
import FaceSwapCamera from '@/components/FaceSwapCamera';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <FaceSwapCamera />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
