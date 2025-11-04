import CodeEditor from '@/components/editorPage/CodeEditor';
import Preview from '@/components/editorPage/Preview';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from 'react-native';

// --- Konfigurace ---
const WINDOW_WIDTH = Dimensions.get('window').width;
const IS_SIDE_BY_SIDE = WINDOW_WIDTH >= 700;

// Barevné možnosti přesunuty do CodeEditor.js, protože se používají pouze tam

export default function EditorScreen() {
  // Všechny stavy a logika zůstávají v hlavní komponentě
  const { name } = useLocalSearchParams();
const decodedName = decodeURIComponent(name as string);

  const userName = decodedName || 'Návštěvník';

  // Tyto barvy jsou definovány v CodeEditor.js, ale výchozí hodnota musí být zde
  const defaultHeaderColor = '#E65100';
  const defaultMessageColor = '#333333';

  const [headerColor, setHeaderColor] = useState(defaultHeaderColor);
  const [messageColor, setMessageColor] = useState(defaultMessageColor);
  const [taglineText, setTaglineText] = useState('Budoucí student IT na SPSUL');
  const [messageText, setMessageText] = useState('Uprav si text své vizitky!');

  // Odvozený stav (URL pro QR kód) také zůstává zde
  const targetUrl = useMemo(() => {
    return `http://localhost:8081/demo?j=${encodeURIComponent(userName)}&hc=${headerColor.replace('#', '')}&mc=${messageColor.replace('#', '')}&tag=${encodeURIComponent(taglineText)}&msg=${encodeURIComponent(messageText)}`;
  }, [userName, headerColor, messageColor, taglineText, messageText]);

  const goBackToHome = () => {
      // Používáme router.back(), který by měl fungovat jako návrat,
      // ale pro jistotu návratu na index použijeme router.push('/')
      router.push('/');
  };

  return (
    <ScrollView contentContainerStyle={styles.contentContainer} style={{ flex: 1, backgroundColor: '#F7F7F7', borderColor: "#E65100", borderWidth: 3, }}>

      <View style={styles.headerBar}>
            {/* Šipka zpět (levý roh) */}
            <TouchableOpacity onPress={goBackToHome} style={styles.iconButton}>
                <Ionicons name="arrow-back" size={24} color="#E65100" />
            </TouchableOpacity>

            {/* Logo (pravý roh) */}
            <Image
                source={require('../assets/school_logo.webp')} // Použijte require() pro lokální obrázky
                style={styles.logo}
                resizeMode="contain"
            />
        </View>
      <View style={IS_SIDE_BY_SIDE ? styles.sideBySideWrapper : styles.verticalWrapper}>

        {/* -------------------- SEKCE KÓDU (Editor) -------------------- */}
        <CodeEditor
          userName={userName}
          headerColor={headerColor}
          messageColor={messageColor}
          taglineText={taglineText}
          messageText={messageText}
          onHeaderColorChange={setHeaderColor}
          onMessageColorChange={setMessageColor}
          onTaglineTextChange={setTaglineText}
          onMessageTextChange={setMessageText}
          isSideBySide={IS_SIDE_BY_SIDE}
        />
        {/* -------------------- KONEC SEKCE KÓDU -------------------- */}


        {/* -------------------- SEKCE NÁHLEDU (Pracovní plocha) -------------------- */}
        <Preview
          userName={userName}
          headerColor={headerColor}
          messageColor={messageColor}
          taglineText={taglineText}
          messageText={messageText}
          targetUrl={targetUrl}
          isSideBySide={IS_SIDE_BY_SIDE}
        />
        {/* -------------------- KONEC SEKCE NÁHLEDU -------------------- */}

      </View>
    </ScrollView>
  );
}

// === STYLY ===
// Zde zůstanou pouze styly pro hlavní layout obrazovky
const styles = StyleSheet.create({
  contentContainer: { 
    padding: 15, 
    paddingTop: 40, // Upravíme paddingTop, aby obsah nebyl pod pevnou hlavičkou
    alignItems: 'center', 
  },
  // NOVÝ STYL PRO HLAVIČKU
  headerBar: {
    position: 'absolute', // Absolutní pozice, aby byla v rohu ScrollView
    top: 0,
    left: 0,
    right: 0,
    height: 60, // Pevná výška hlavičky
    flexDirection: 'row',
    justifyContent: 'space-between', // Rozmístí obsah po stranách
    alignItems: 'center',
    paddingHorizontal: 15,
    zIndex: 10, // Zajistí, že bude nahoře nad ostatním obsahem
  },
  iconButton: {
    padding: 5, // Zvětší klikatelnou plochu
  },
  logo: {
    width: 40, // Upravte podle potřeby
    height: 40, // Upravte podle potřeby
  },
  pageHeader: { fontSize: 20, fontWeight: 'bold', color: '#E65100', },
  sideBySideWrapper: { flexDirection: 'row', width: '95%', maxWidth: 1400, alignItems: 'flex-start', justifyContent: 'space-between', marginTop: 40, },
  verticalWrapper: { width: '100%', alignItems: 'center',  marginTop: 40, },
});
