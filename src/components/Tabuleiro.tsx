import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import QuadradoTabuleiro from './QuadradoTabuleiro';

const larguraTela = Dimensions.get('window').width;
const tamanhoTabuleiro = larguraTela * 0.8;

export default function Tabuleiro() {
  // Array estático apenas para desenhar o tabuleiro na tela
  const tabuleiroEstatico = ['X', 'O', '', '', 'X', '', '', '', 'O'];

  return (
    <View style={styles.tabuleiro}>
      {tabuleiroEstatico.map((cell, index) => (
        <QuadradoTabuleiro key={index} valor={cell} />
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