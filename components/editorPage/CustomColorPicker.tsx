import React, { useRef, useState } from 'react';
import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

const CustomSelectAbsolute = ({ options, onSelect, placeholder = 'Vyberte volbu' }: any) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState(options[0]?.label || '');
  const triggerRef = useRef<any>(null);
  const [triggerLayout, setTriggerLayout] = useState({ x: 0, y: 0, width: 0, height: 0 });

  // Funkce pro výběr volby
  const handleSelect = (item: any) => {
    setSelectedValue(item.label);
    onSelect(item.value); // Předání skutečné hodnoty
    setIsOpen(false); // Zavření dropdownu
  };

  // Vykreslení jedné volby
  const renderOption = ({ item }: any) => (
    <TouchableOpacity
      style={styles.optionItem}
      onPress={() => handleSelect(item)}
    >
      {/* Řešení 1: Kolečka a Text na jednom řádku */}
      <View 
        style={[styles.colorCircle, { backgroundColor: item.value }]} 
      />
      <Text style={styles.optionText}>{item.label}</Text>
    </TouchableOpacity>
  );

  // We'll render the trigger normally but show the dropdown inside a
  // transparent fullscreen Modal so it overlays everything (works around
  // parent stacking/overflow issues).
  const openDropdown = () => {
    // Measure trigger position on screen so we can position dropdown
    // directly below it inside the Modal.
    try {
      if (triggerRef.current && triggerRef.current.measureInWindow) {
        triggerRef.current.measureInWindow((x: number, y: number, width: number, height: number) => {
          setTriggerLayout({ x, y, width, height });
          setIsOpen(true);
        });
      } else {
        // Fallback: just open modal without measured position
        setIsOpen(true);
      }
    } catch (e) {
      // If measure fails, still open dropdown
      console.warn('measureInWindow failed', e);
      setIsOpen(true);
    }
  };

  const closeDropdown = () => setIsOpen(false);

  return (
    <View style={styles.container}>
      {/* 1. Hlavní Tlačítko (Trigger) */}
      <View ref={triggerRef} collapsable={false}>
        <TouchableOpacity
          style={styles.button}
          onPress={openDropdown} // measure and open modal
        >
          <Text style={styles.buttonText}>
            {selectedValue || placeholder}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Fullscreen transparent Modal so dropdown overlays everything */}
      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        onRequestClose={closeDropdown}
      >
        <TouchableWithoutFeedback onPress={closeDropdown}>
          <View style={styles.modalOverlay} />
        </TouchableWithoutFeedback>

        {/* Position dropdown using measured triggerLayout. Add a small
            offset so it sits under the trigger. */}
        <View
          style={[
            styles.dropdown,
            {
              position: 'absolute',
              top: triggerLayout.y + triggerLayout.height + 4,
              left: triggerLayout.x,
              width: Math.max(160, triggerLayout.width || 160),
            },
          ]}
          pointerEvents="box-none"
        >
          <FlatList
            data={options}
            renderItem={renderOption}
            keyExtractor={(item) => item.value.toString()}
            scrollEnabled={true}
            style={styles.dropdownList}
          />
        </View>
      </Modal>
    </View>
  );
};

// 2. Styly
const styles = StyleSheet.create({
  container: {
    // Klíčové: Umožňuje absolutní pozicování potomka (dropdownu)
    position: 'relative', 
    // Řešení 2: Odstraněním width: '100%' z containeru se vyhneme potenciálnímu 
    // automatickému zmenšování. Místo toho nastavíme pevné rozměry pro tlačítko/dropdown.
    // Zachováme padding, ale odebereme width: '100%'.
    paddingHorizontal: 20, 
    marginBottom: 15,
    // Řešení 3: Zvýšíme z-index, aby byl nad vším ostatním!
    zIndex: 1000, 
  },
  // --- Tlačítko (Trigger) ---
  button: {
    marginTop: 10,
    padding: 5,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    backgroundColor: '#fff',
    // Řešení 2: Nastavíme pevnou/minimální šířku pro zachování velikosti
    // alignSelf: 'flex-start', // Zabraňuje natažení na 100% šířky kontejneru
    borderBottomLeftRadius: 5, 
    borderBottomRightRadius: 5,
  },
  buttonText: {
    fontSize: 16,
    color: '#333',
  },
  // --- Dropdown Menu (Absolutně Pozicovaný) ---
  dropdown: {
    position: 'absolute',
    top: 40, // Odsazení pod tlačítko (zhruba výška tlačítka)
    // Řešení 2: Nastavíme šířku, která se shoduje s tlačítkem.
    // Použijeme pevnou šířku nebo relativní k tlačítku, pokud je to možné.
    // Zde použijeme `width: 'auto'` a `alignSelf` na buttonu, ale pro absolutně 
    // pozicovaný element je nejlepší fixní šířka nebo:
    width: 200, // Nastavte pevnou šířku, která se hodí pro váš design
    // left: 20, // Tyto hodnoty způsobují, že se dropdown zarovnává k paddingu containeru
    // right: 20, // a ignoruje šířku tlačítka, což je problém
    // Místo toho zarovnáme k levému okraji tlačítka:
    left: 20, 
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    maxHeight: 200, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
    // Řešení 3: Z-index musí být dostatečně vysoký
    zIndex: 999,
  },
  dropdownList: {
    // Žádné speciální styly
  },
  optionItem: {
    // Řešení 1: Flexbox pro řádek a vertikální zarovnání
    flexDirection: 'row', 
    alignItems: 'center', // Vertikální zarovnání kolečka a textu
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
  colorCircle: {
    width: 14,
    height: 14,
    borderRadius: 7, 
    marginRight: 8, 
    borderWidth: 1, 
    borderColor: '#aaa',
  }
  ,
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'transparent',
  }
});

export default CustomSelectAbsolute;