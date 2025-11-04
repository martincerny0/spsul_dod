import React, { useRef, useState } from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View
} from 'react-native';
import * as Animatable from 'react-native-animatable';
import CustomSelectAbsolute from './CustomColorPicker';

// 🎨 Konfigurace barev
const COLOR_OPTIONS = [
    { label: 'Orange', value: '#E65100' },
    { label: 'Blue', value: '#007AFF' },
    { label: 'Black', value: '#333333' },
    { label: 'Gray', value: '#666666' },
]



// 🧩 Komponenta AutoWidthInput
const AutoWidthInput = ({ value, onChangeText, style, textStyle, editable = true } : { value: string, onChangeText: (text: string) => void, style?: any, textStyle?: any, editable?: boolean }) => {
    const [inputWidth, setInputWidth] = useState(20);
    // 1. Vytvoření reference pro TextInput
    const inputRef = useRef<TextInput>(null);

    // 2. Funkce pro zaostření na TextInput
    const focusInput = () => {
        if (editable && inputRef.current) {
            // Skryjeme klávesnici pro případ, že je otevřená, i když to obvykle není nutné,
            // ale zaostření by mělo klávesnici otevřít.
            // Keyboard.dismiss(); 
            inputRef.current.focus();
        }
    };

    return (
        // 3. Obalení dotykovou komponentou
        <TouchableWithoutFeedback onPress={focusInput}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                {/* Neviditelný text pro měření délky */}
                <Text
                    style={[textStyle, { position: 'absolute', opacity: 0, zIndex: -1 }]} // zIndex: -1 by mohl pomoci zajistit, že nebude překrývat TextInput, i když je neviditelný
                    onLayout={(e) => setInputWidth(e.nativeEvent.layout.width + 10)} // +10 = rezerva
                >
                    {value || ' '}
                </Text>

                <TextInput
                    ref={inputRef} // 4. Připojení reference
                    value={value}
                    onChangeText={onChangeText}
                    style={[style, { width: inputWidth }]}
                    editable={editable}
                    numberOfLines={1}
                    multiline={false}
                />
            </View>
        </TouchableWithoutFeedback>
    );
};


// 💻 Hlavní komponenta CodeEditor
export default function CodeEditor({
    userName,
    headerColor,
    messageColor,
    taglineText,
    messageText,
    onHeaderColorChange,
    onMessageColorChange,
    onTaglineTextChange,
    onMessageTextChange,
    isSideBySide
} : {
    userName: string,
    headerColor: string,
    messageColor: string,
    taglineText: string,
    messageText: string,
    onHeaderColorChange: (color: string) => void,
    onMessageColorChange: (color: string) => void,
    onTaglineTextChange: (text: string) => void,
    onMessageTextChange: (text: string) => void,
    isSideBySide: boolean
}) {

    const styles = getEditorStyles(isSideBySide);

    return (
        <Animatable.View animation="fadeInLeft" duration={800} style={styles.codeEditor}>
            <Text style={styles.codeComment}>{"// HTML CSS Editor kódu"}</Text>

            {/* H1 element (Jméno) */}
            <View style={styles.codeLine}>
                <Text style={styles.codeTag}>&lt;h1 </Text>
                <Text style={styles.codeAttribute}>style</Text>
                <Text style={styles.codeOperator}>=&quot;color:</Text>
          <CustomSelectAbsolute // Změněná komponenta
        options={COLOR_OPTIONS}
        onSelect={onHeaderColorChange}
        placeholder="Vyberte barvu..."
      />
                <Text style={styles.codeOperator}>;&quot;&gt;</Text>

                <AutoWidthInput
                    value={userName}
                    onChangeText={() => {}}
                    editable={false}
                    style={[styles.codeTextInput, styles.h1Input]}
                    textStyle={[styles.codeTextInput, styles.h1Input]}
                />

                <Text style={styles.codeTag}>&lt;/h1&gt;</Text>
            </View>

            {/* P element (Tagline) */}
            <View style={styles.codeLine}>
                <Text style={styles.codeTag}>&lt;p </Text>
                <Text style={styles.codeAttribute}>style</Text>
                <Text style={styles.codeOperator}>=&quot;color:</Text>
          <CustomSelectAbsolute // Změněná komponenta
        options={COLOR_OPTIONS}
        onSelect={onMessageColorChange}
        placeholder="Vyberte barvu..."
      />
                <Text style={styles.codeOperator}>&quot;&gt;</Text>

                <AutoWidthInput
                    value={taglineText}
                    onChangeText={onTaglineTextChange}
                    style={[styles.codeTextInput, styles.pInput]}
                    textStyle={[styles.codeTextInput, styles.pInput]}
                />

                <Text style={styles.codeTag}>&lt;/p&gt;</Text>
            </View>

            {/* Další text (P element) */}
            <View style={styles.codeLine}>
                <Text style={styles.codeTag}>&lt;p&gt;</Text>
                <AutoWidthInput
                    value={messageText}
                    onChangeText={onMessageTextChange}
                    style={[styles.codeTextInput, styles.pInput]}
                    textStyle={[styles.codeTextInput, styles.pInput]}
                />
                <Text style={styles.codeTag}>&lt;/p&gt;</Text>
            </View>
        </Animatable.View>
    );
}


// const pickerStyles = StyleSheet.create({
//   pickerWrapper: {
//     backgroundColor: '#F7F7F7',
//     borderRadius: 5,
//     height: 20,
//     justifyContent: 'center',
//     overflow: 'hidden',
//     marginHorizontal: 5,
//     borderColor: '#E0E0E0',
//   },
//   codePicker: {
//     width: 150,
//     height: 30,
//     color: '#333333',
//     borderWidth: 2,
//     borderColor: '#E0E0E0',
//     borderRadius: 5,
//   },
//     pickerItem: {
//     backgroundColor: '#11ff00ff',
//     color: '#333333',
    
//   },
// });

const getEditorStyles = (isSideBySide : boolean) => {
  const codeTextBase = {
    fontFamily: Platform.OS === 'ios' ? 'Courier New' : 'monospace',
    fontSize: 16,
    lineHeight: 24,
  };

  return StyleSheet.create({
    codeEditor: {
      flex: isSideBySide ? 1 : undefined,
      width: isSideBySide ? undefined : '100%',
      marginRight: isSideBySide ? 15 : 0,
      padding: 20,
      backgroundColor: '#F9F9F9', // sladěno s Preview
      borderRadius: 10,
      marginBottom: isSideBySide ? 0 : 20,
          borderWidth: 4, borderColor: '#FFFFFF',
            minHeight: 450,

      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 5,
      elevation: 6,
    },
    codeComment: {
      ...codeTextBase,
      fontSize: 14,
      color: '#999999',
      marginBottom: 15,
    },
    codeLine: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
      marginBottom: 10,
    },
    codeTag: {
      ...codeTextBase,
      color: '#D94F00',
    },
    codeAttribute: {
      ...codeTextBase,
      color: '#E68A00',
    },
    codeOperator: {
      ...codeTextBase,
      color: '#98C379',
    },
    codeTextInput: {
      ...codeTextBase,
      padding: 0,
      marginHorizontal: 5,
      paddingVertical: 2,
      minWidth: 10,
      color: '#404040',
    },
    h1Input: {
    //   color: '#E65100', // sladěno s header
    },
    pInput: {
    //   color: '#98C379', // sladěno s tagline
    },
  });
};

