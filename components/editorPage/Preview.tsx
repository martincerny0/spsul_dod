import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  View
} from 'react-native';
import * as Animatable from 'react-native-animatable';
import QRCode from 'react-native-qrcode-svg';
import Svg, { Circle, Defs, Pattern, Rect } from 'react-native-svg';

// Import assetů přesunut sem
const schoolLogo = require('../../assets/school_logo.webp');
const schoolImage = require('../../assets/school_building.jpg');

// --- Konfigurace pozadí ---
const DOT_SIZE = 1;
const GRID_SPACING = 20;
const DOT_COLOR = '#D0D0D0';

// Komponenta DottedGridBackground přesunuta sem
const DottedGridBackground = ({ children, style } : { children: React.ReactNode, style?: any }) => {
  return (
    <View style={style}>
      <Svg
        style={StyleSheet.absoluteFill}
        width="100%"
        height="100%"
      >
        <Defs>
          <Pattern
            id="dotGrid"
            x="0"
            y="0"
            width={GRID_SPACING}
            height={GRID_SPACING}
            patternUnits="userSpaceOnUse"
          >
            <Circle
              cx={GRID_SPACING / 2}
              cy={GRID_SPACING / 2}
              r={DOT_SIZE}
              fill={DOT_COLOR}
            />
          </Pattern>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill="url(#dotGrid)" />
      </Svg>
      {children}
    </View>
  );
};

// Hlavní komponenta Preview
// Přijímá všechen potřebný stav jako props (pouze pro čtení)
export default function Preview({
  isDemo = false,
  userName,
  headerColor,
  messageColor,
  taglineText,
  messageText,
  targetUrl,
  isSideBySide
} : {
  isDemo?: boolean,
  userName: string,
  headerColor: string,
  messageColor: string,
  taglineText: string,
  messageText: string,
  targetUrl: string,
  isSideBySide: boolean
}) {
  
  // Styly jsou generovány funkcí
  const styles = getPreviewStyles(isSideBySide);
  console.log(targetUrl);
  return (
    <Animatable.View animation="fadeInRight" duration={800} delay={200} style={styles.previewContainer}>
      <DottedGridBackground style={styles.canvasBackground}>
        
        {/* 1. Vizitka */}
        <Animatable.View animation="zoomIn" delay={300} style={styles.card}>
          <Image source={schoolImage} style={styles.cardImage} resizeMode="cover" />
          <View style={styles.cardContent}>
            <View style={styles.logoAndHeader}>
              <Image source={schoolLogo} style={styles.cardLogo} resizeMode="contain" />
              <Text style={[styles.cardHeader, { color: headerColor }]}>{userName}</Text>
            </View>
            <Text style={[styles.cardTagline, { color: messageColor }]}>{taglineText}</Text>
            <View style={styles.separator} />
            <Text style={styles.cardMessage}>{messageText}</Text>
            <Text style={styles.cardFooter}>Střední Průmyslová Škola, Resslova 5 - středisko Stříbrníky</Text>
          </View>
        </Animatable.View>
        
        {/* 2. QR Kód */}
        <div style={{display: `${isDemo ? "none" : "block"}`}}>
        <View style={styles.qrCodeWrapper}>
          <QRCode value={targetUrl} size={isSideBySide ? 80 : 60} color="black" backgroundColor="white" />
        </View>
        </div>

      </DottedGridBackground>
    </Animatable.View>
  );
}

// Funkce, která vrací styly pro náhled
const getPreviewStyles = (isSideBySide : boolean) => StyleSheet.create({
  previewContainer: {
    flex: isSideBySide ? 1 : undefined,
    width: isSideBySide ? undefined : '100%',
    minHeight: 450,
    borderRadius: 10,
    borderWidth: 4, borderColor: '#FFFFFF',
    overflow: 'hidden',
    backgroundColor: '#F9F9F9',
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 5, elevation: 6,
    
  },
  canvasBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    borderRadius: 10,
  },
  card: {
    width: '95%',
    maxWidth: 380,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#fff',
    borderWidth: 1, borderColor: '#E0E0E0',
    shadowColor: '#000', shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.15, shadowRadius: 10, elevation: 10,
  },
  cardImage: { width: '100%', height: 100, },
  cardContent: { paddingTop: 20, paddingRight:20, paddingLeft:20, paddingBottom:20, alignItems: 'flex-start', width: '100%', },
  logoAndHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, },
  cardLogo: { width: 40, height: 40, marginRight: 10, },
  cardHeader: { fontSize: 24, fontWeight: 'bold', textAlign: 'left', flexShrink: 1 },
  cardTagline: { fontSize: 15, fontWeight: '600', marginBottom: 15, textAlign: 'left', },
  separator: { height: 1, width: '100%', backgroundColor: '#E0E0E0', marginBottom: 15, },
  cardMessage: { fontSize: 14, color: '#666', textAlign: 'left', },
  cardFooter: { fontSize: 12, color: '#999', textAlign: 'left', marginTop: 4, },
  
  qrCodeWrapper: {
    position: 'absolute',
    zIndex: 10,
    bottom: 0,
    right: 0,
    backgroundColor: 'white',
    padding: 8,
    paddingBlockEnd: 4,
    paddingRight: 4,
    borderRadius: 8,
    borderTopRightRadius: 0,
    borderBottomLeftRadius: 0,
    alignItems: 'center',
  },
  qrCode: {
    borderRadius: 8,
  },
});
