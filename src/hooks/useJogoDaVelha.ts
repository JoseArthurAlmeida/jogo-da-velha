import { useState, useRef } from 'react';
import { Alert } from 'react-native';
import { Tabuleiro, Jogador } from '../MotorDoJogo';

export function useJogoDaVelha() {
  const motorJogo = useRef(new Tabuleiro()).current;

  const [board, setBoard] = useState<Jogador[]>(motorJogo.getGrid());
  const [placarHumano, setPlacarHumano] = useState(0);
  const [placarCpu, setPlacarCpu] = useState(0);

  const reiniciarRodada = () => {
    motorJogo.reiniciar();
    setBoard([...motorJogo.getGrid()]);
  };

  const processarFimDeJogo = (): boolean => {
    const status = motorJogo.verificarStatus();

    if (status) {
      if (status === 'X') {
        setPlacarHumano(prev => prev + 1);
        Alert.alert('🏆 Você Venceu!', 'Parabéns!', [{ text: 'Jogar Novamente', onPress: reiniciarRodada }]);
      } else if (status === 'O') {
        setPlacarCpu(prev => prev + 1);
        Alert.alert('💻 Computador Venceu!', 'Tente outra vez.', [{ text: 'Jogar Novamente', onPress: reiniciarRodada }]);
      } else if (status === 'Empate') {
        Alert.alert('⚖️ Empate!', 'Deu Velha.', [{ text: 'Jogar Novamente', onPress: reiniciarRodada }]);
      }
      return true;
    }
    return false;
  };

  const realizarJogada = (index: number) => {
    const jogadaValida = motorJogo.fazerJogada(index, 'X');
    if (!jogadaValida) return;

    setBoard([...motorJogo.getGrid()]);

    if (processarFimDeJogo()) return;

    // Jogada da CPU
    setTimeout(() => {
      const movimentosLivres = motorJogo.obterMovimentosDisponiveis();
      if (movimentosLivres.length > 0) {
        const indexAleatorio = Math.floor(Math.random() * movimentosLivres.length);
        const escolhaDaCPU = movimentosLivres[indexAleatorio];
        
        motorJogo.fazerJogada(escolhaDaCPU, 'O');
        setBoard([...motorJogo.getGrid()]);
        
        processarFimDeJogo();
      }
    }, 500);
  };

  const zerarPlacar = () => {
    reiniciarRodada();
    setPlacarHumano(0);
    setPlacarCpu(0);
  };

  return {
    board,
    placarHumano,
    placarCpu,
    realizarJogada,
    zerarPlacar
  };
}