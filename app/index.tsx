import React from 'react';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import Placar from '../src/components/Placar';
import Tabuleiro from '../src/components/Tabuleiro';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Jogo da Velha</Text>

      <Placar pontuacaoJogador={3} pontuacaoComputador={1} />

      <Tabuleiro />

      <TouchableOpacity style={styles.resetButton} activeOpacity={0.8}>
        <Text style={styles.resetButtonText}>Reiniciar Jogo</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 30,
  },
  resetButton: {
    marginTop: 50,
    backgroundColor: '#333',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
  },
  resetButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});