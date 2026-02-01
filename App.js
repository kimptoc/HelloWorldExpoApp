import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [isBooVisible, setIsBooVisible] = React.useState(false);

  const handleBooPress = () => {
    setIsBooVisible(true);
  };

  const handleDismiss = () => {
    setIsBooVisible(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>hello world</Text>
      <Pressable style={styles.button} onPress={handleBooPress}>
        <Text style={styles.buttonText}>boo</Text>
      </Pressable>
      <Modal
        animationType="fade"
        transparent
        visible={isBooVisible}
        onRequestClose={handleDismiss}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>boo</Text>
            <Pressable style={styles.dismissButton} onPress={handleDismiss}>
              <Text style={styles.dismissButtonText}>dismiss</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 16,
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#111',
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textTransform: 'lowercase',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  modalContent: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  dismissButton: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    backgroundColor: '#111',
    borderRadius: 8,
  },
  dismissButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textTransform: 'lowercase',
  },
});
