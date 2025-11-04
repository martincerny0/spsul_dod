// KodovaVizitka/app/demo.tsx
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import Preview from '../components/editorPage/Preview';

export default function DemoScreen() {
  const params = useLocalSearchParams();
  
  // Rozkódování a čištění dat z URL parametrů
  const userName = typeof params.j === 'string' ? decodeURIComponent(params.j) : 'Host';
  const headerColor = typeof params.hc === 'string' ? `#${params.hc}` : '#333333';
  const messageColor = typeof params.mc === 'string' ? `#${params.mc}` : '#666666';
  const taglineText = typeof params.tag === 'string' ? decodeURIComponent(params.tag) : 'Student IT';
  const messageText = typeof params.msg === 'string' ? decodeURIComponent(params.msg) : 'Můj první demo projekt z IT školy.';

  // URL pro QR kód - aktuální URL
  const targetUrl = typeof window !== 'undefined' ? window.location.href : '';

  return (
    <View style={styles.container}>
      <Preview
        userName={userName}
        headerColor={headerColor}
        messageColor={messageColor}
        taglineText={taglineText}
        messageText={messageText}
        targetUrl={targetUrl}
        isSideBySide={false}
        isDemo={true}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
});