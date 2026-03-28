import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Dimensions } from 'react-native';

const larguraTela = Dimensions.get('window').width;
const tamanhoTabuleiro = larguraTela * 0.8;
const quadradoTabuleiro = tamanhoTabuleiro / 3;

interface QuadradoTabuleiroProps {
  valor: string | null;
  onPress: () => void;
}

export default function QuadradoTabuleiro({ valor, onPress }: QuadradoTabuleiroProps) {
  return (
    <TouchableOpacity style={styles.quadrado} activeOpacity={0.7} onPress={onPress}>
      <Text style={[styles.texto, valor === 'X' ? styles.xText : styles.oText]}>
        {valor}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  quadrado: {
    width: quadradoTabuleiro - (4 / 3),
    height: quadradoTabuleiro - (4 / 3),
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  texto: {
    fontSize: quadradoTabuleiro * 0.5,
    fontWeight: 'bold',
  },
  xText: { color: '#FF6B6B' },
  oText: { color: '#4ECDC4' },
});