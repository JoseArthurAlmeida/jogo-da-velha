export type Jogador = 'X' | 'O';
export type Celula = Jogador | null;

export class Tabuleiro {
    private grid: Celula[];

    constructor() {
        this.grid = Array(9).fill(null);
    }

    getGrid(): Celula[] {
        return [...this.grid];
    }

    obterMovimentosDisponiveis(): number[] {
        return this.grid
            .map((valor, index) => valor === null ? index : null)
            .filter((index): index is number => index !== null);
    }

    fazerJogada(posicao: number, jogador: Jogador): boolean {
        if (posicao < 0 || posicao > 8) return false;

        if (this.grid[posicao] === null) {
            this.grid[posicao] = jogador;
            return true;
        }
        return false;
    }

    desfazerJogada(posicao: number): void {
        if (posicao >= 0 && posicao <= 8) {
            this.grid[posicao] = null;
        }
    }

    verificarStatus(): Jogador | 'Empate' | null {
        const condicoesVitoria: [number, number, number][] = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];

        for (let linha of condicoesVitoria) {
            const [a, b, c] = linha;
            if (this.grid[a] && this.grid[a] === this.grid[b] && this.grid[a] === this.grid[c]) {
                return this.grid[a];
            }
        }

        if (!this.grid.includes(null)) {
            return 'Empate';
        }

        return null;
    }

    reiniciar(): void {
        this.grid = Array(9).fill(null);
    }

    private minimax(jogador: Jogador): number {
        const status = this.verificarStatus();

        if (status === 'O') return 10;
        if (status === 'X') return -10;
        if (status === 'Empate') return 0;

        const movimentos = this.obterMovimentosDisponiveis();

        if (jogador === 'O') {
            let melhor = -Infinity;
            for (let mov of movimentos) {
                this.grid[mov] = 'O'; 
                const valor = this.minimax('X');
                this.desfazerJogada(mov);
                melhor = Math.max(melhor, valor);
            }
            return melhor;
        } else {
            let melhor = Infinity;
            for (let mov of movimentos) {
                this.grid[mov] = 'X';
                const valor = this.minimax('O');
                this.desfazerJogada(mov);
                melhor = Math.min(melhor, valor);
            }
            return melhor;
        }
    }

    obterMelhorJogadaCPU(): number {
        let melhorValor = -Infinity;
        let melhorMovimento = -1;

        const movimentos = this.obterMovimentosDisponiveis();

        for (let mov of movimentos) {
            this.grid[mov] = 'O';
            const valor = this.minimax('X');
            this.desfazerJogada(mov);

            if (valor > melhorValor) {
                melhorValor = valor;
                melhorMovimento = mov;
            }
        }

        return melhorMovimento;
    }
}