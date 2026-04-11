import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import QuadradoTabuleiro from './QuadradoTabuleiro';

interface TabuleiroProps {
  board: (string | null)[];
  onPress: (index: number) => void;
}

const larguraTela = Dimensions.get('window').width;
const tamanhoTabuleiro = larguraTela * 0.8;

export default function Tabuleiro({ board, onPress }: TabuleiroProps) {
  return (
    <View style={styles.tabuleiro}>
      {board.map((cell, index) => (
        <QuadradoTabuleiro 
          key={index} 
          valor={cell} 
          onPress={() => onPress(index)} 
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  tabuleiro: {
    width: tamanhoTabuleiro,
    height: tamanhoTabuleiro,
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: '#333',
    gap: 2,
  },
});