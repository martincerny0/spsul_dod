import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import * as Animatable from 'react-native-animatable';

const schoolLogo = require('../assets/school_logo.webp');

export default function IndexScreen() {
  const [userName, setUserName] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const router = useRouter();

 const handleNavigate = () => {
  if (userName.trim()) {
    const encodedName = encodeURIComponent(userName.trim()); 
    router.push({
      pathname: '/editor',
      params: { name: encodedName } 
    });
  } else {
    setShowAlert(true);
  }
};

  return (
    <View style={styles.container}>
      {/* Custom alert */}
      <CustomAlert
        visible={showAlert}
        message="Prosím, zadej své jméno!"
        onClose={() => setShowAlert(false)}
      />

      {/* Logo a texty */}
      <Animatable.View animation="fadeInDown" delay={200} duration={1000} style={styles.logoContainer}>
        <Image source={schoolLogo} style={styles.logo} resizeMode="contain" />
        <Text style={styles.schoolName}>SPSUL</Text> 
      </Animatable.View>

      <Animatable.View animation="fadeInUp" delay={500} duration={1000} style={styles.contentArea}>
        <Text style={styles.eventTitle}>Den Otevřených Dveří</Text>
        <Text style={styles.tagline}>Vyzkoušej si svůj první kód!</Text>

        <Text style={styles.label}>Jaké je tvé jméno?</Text>
        <TextInput
          style={styles.input}
          placeholder="Zadej své jméno zde..."
          placeholderTextColor="#aaa"
          value={userName}
          onChangeText={setUserName}
        />
        
        <Animatable.View animation="pulse" easing="ease-out" iterationCount="infinite" style={{marginTop: 20}}>
          <TouchableOpacity style={styles.button} onPress={handleNavigate}>
            <Text style={styles.buttonText}>Začít Kódovat! {">>"}</Text>
          </TouchableOpacity>
        </Animatable.View>
      </Animatable.View>
    </View>
  );
}

// --- Custom Alert komponenta ---
function CustomAlert({ visible, message, onClose } : { visible: boolean, message: string, onClose: () => void }) {
  if (!visible) return null;

  return (
    <Modal transparent animationType="fade" visible={visible}>
      <View style={alertStyles.overlay}>
        <Animatable.View animation="zoomIn" duration={300} style={alertStyles.alertBox}>
          <Text style={alertStyles.alertTitle}>Upozornění</Text>
          <Text style={alertStyles.alertMessage}>{message}</Text>
          <TouchableOpacity onPress={onClose} style={alertStyles.closeButton}>
            <Text style={alertStyles.closeButtonText}>OK</Text>
          </TouchableOpacity>
        </Animatable.View>
      </View>
    </Modal>
  );
}

const alertStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  alertBox: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: 25,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 10,
  },
  alertTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#E65100',
    marginBottom: 10,
  },
  alertMessage: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
  },
  closeButton: {
    backgroundColor: '#E65100',
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderRadius: 10,
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

// --- původní styly ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: 50,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 10,
  },
  schoolName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  contentArea: {
    alignItems: 'center',
    width: '90%',
  },
  eventTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#E65100',
    marginBottom: 10,
    textAlign: 'center',
  },
  tagline: {
    fontSize: 18,
    color: '#555',
    marginBottom: 40,
    textAlign: 'center',
  },
  label: {
    fontSize: 18,
    color: '#444',
    marginBottom: 15,
  },
  input: {
    width: '80%',
    padding: 15,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderColor: '#E0E0E0',
    borderWidth: 1,
    fontSize: 18,
    textAlign: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },
  button: {
    backgroundColor: '#E65100',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    shadowColor: '#E65100',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});
