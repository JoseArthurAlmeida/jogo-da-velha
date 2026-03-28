import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface PlacarProps {
  pontuacaoJogador: number;
  pontuacaoComputador: number;
}

export default function Placar({ pontuacaoJogador, pontuacaoComputador }: PlacarProps) {
  return (
    <View style={styles.placar}>
      <View style={styles.placarBox}>
        <Text style={styles.placarNome}>Você</Text>
        <Text style={styles.pontuacao}>{pontuacaoJogador}</Text>
      </View>
      <Text style={styles.vsText}>VS</Text>
      <View style={styles.placarBox}>
        <Text style={styles.placarNome}>Computador</Text>
        <Text style={styles.pontuacao}>{pontuacaoComputador}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  placar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '80%',
    marginBottom: 40,
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  placarBox: { alignItems: 'center' },
  placarNome: { fontSize: 16, color: '#666', fontWeight: '600' },
  pontuacao: { fontSize: 28, fontWeight: 'bold', color: '#333', marginTop: 5 },
  vsText: { fontSize: 20, fontWeight: 'bold', color: '#999' },
});