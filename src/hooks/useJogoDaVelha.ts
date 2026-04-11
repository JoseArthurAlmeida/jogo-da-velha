import { useState, useRef } from 'react';
import { Alert } from 'react-native';
import { Tabuleiro, Celula } from '../MotorDoJogo';

export function useJogoDaVelha() {
  const motorJogo = useRef(new Tabuleiro()).current;

  const [board, setBoard] = useState<Celula[]>(motorJogo.getGrid());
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
        Alert.alert('Você Venceu!', 'Isso é impossível!', [{ text: 'Jogar Novamente', onPress: reiniciarRodada }]);
      } else if (status === 'O') {
        setPlacarCpu(prev => prev + 1);
        Alert.alert('Computador Venceu!', 'A IA Minimax é implacável.', [{ text: 'Jogar Novamente', onPress: reiniciarRodada }]);
      } else if (status === 'Empate') {
        Alert.alert('Empate!', 'Deu Velha.', [{ text: 'Jogar Novamente', onPress: reiniciarRodada }]);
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

    setTimeout(() => {
      const escolhaDaCPU = motorJogo.obterMelhorJogadaCPU();
      
      if (escolhaDaCPU !== -1) {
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